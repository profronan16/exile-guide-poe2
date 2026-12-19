const $=s=>document.querySelector(s);
let token=location.hash.slice(1)||localStorage.getItem('companion-token')||sessionStorage.getItem('companion-token');
if(token)localStorage.setItem('companion-token',token);
history.replaceState(null,'',location.pathname+location.search);
if(new URLSearchParams(location.search).has('compact'))document.body.classList.add('compact');
let data,tab='now',timer,renderKey='',mode='local';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(route,body){if(body&&mode==='cloud')body={...body,revision:data?.state.revision};const res=await fetch('/api/'+route,{method:body?'POST':'GET',headers:{'x-companion-token':token||'','Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});const json=await res.json();if(!res.ok){const error=Error(json.error);error.status=res.status;throw error;}return json;}
function toast(message){$('#toast').textContent=message;$('#toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('#toast').style.display='none',5000);}
async function update(body){try{await api('state',body);await refresh(true);}catch(e){toast(e.message);await refresh(true);}}
function taskCard(t){const blocked=(t.requires||[]).some(k=>!data.state.unlocks[k]);return `<article class="task ${data.state.done[t.id]?'done':''}"><input type="checkbox" aria-label="Concluir ${esc(t.title)}" data-task="${t.id}" ${data.state.done[t.id]?'checked':''} ${blocked?'disabled':''}><div><span class="tag">ATO ${t.act} · ${esc(t.kind)}</span><h3>${esc(t.title)}</h3><p>${esc(t.hint)}</p>${blocked?'<p>🔒 Confirme os desbloqueios anteriores.</p>':''}${t.en?`<button class="copy" data-copy="${esc(t.en)}">Copiar nome em inglês ↗</button>`:''}</div></article>`;}
function render(){const {state:s,tasks,metadata:m}=data; const set=data.skillSets?.find(x=>x.act===Math.min(s.act,7))||data.skillSets?.[0];
 $('#character').textContent=s.character||'Configure seu personagem';$('#level').textContent=s.level;$('#act').value=s.act;
 $('#connection').textContent=(mode==='cloud'?(s.lastSync?'Sincronizado: '+new Date(s.lastSync).toLocaleTimeString('pt-BR'):'Online · nível manual até conectar o leitor do PC'):(s.tracking?'Log: '+data.logStatus:'Acompanhamento manual'))+(s.zone?' · '+s.zone:'');
 $('#localSettings').hidden=mode==='cloud';
 if(mode==='cloud')$('#shareHelp').textContent='Compartilhe o link com chave para consultar e editar o mesmo progresso. Funciona em qualquer rede e com o PC desligado. Para nível automático, execute Sincronizar-Online.cmd no PC; nunca compartilhe a chave publicamente.';
 $('#notice').textContent=m.notice;$('#source').href=data.source;$('#checked').textContent='Fonte consultada em '+m.checked;
 const visible=tasks.filter(t=>t.act<=s.act),pending=visible.filter(t=>!s.done[t.id]&&!(t.requires||[]).some(k=>!s.unlocks[k]));
 let html='';
 if(tab==='now'){
  html=`<div class="section-head"><h2>Suas próximas ações</h2><small>${visible.filter(t=>s.done[t.id]).length} / ${visible.length} concluídas</small></div><div class="progress"><progress aria-label="Progresso das etapas" max="${visible.length||1}" value="${visible.filter(t=>s.done[t.id]).length}"></progress></div>`;
  html+=pending.slice(0,3).map(taskCard).join('')||'<div class="empty">Etapas disponíveis concluídas. Confira os bloqueios e ajuste o ato quando avançar.</div>';
  if(set)html+='<article class="card gold"><span class="tag">CONFIGURAÇÃO ATUAL</span><h3>'+esc(set.label)+'</h3><p>'+set.tips.map(esc).join('</p><p>')+'</p><p><strong>Gemas-chave:</strong> '+set.skills.map(g=>'<button class="copy" data-copy="'+esc(g)+'">'+esc(g)+'</button>').join(' ')+'</p></article>';
  if(s.act>=5)html+='<div class="empty">Atos 5 e 6: o texto do guia consultado ainda não traz um roteiro específico. Não há etapas inventadas para esses atos.</div>';
  html+='<details><summary>Ver checklist completo até este ato</summary>'+visible.map(taskCard).join('')+'</details>';
 }else if(tab==='gems'){
  html='<div class="section-head"><h2>Gemas & desbloqueios</h2></div>'+visible.filter(t=>['Gema','Suporte','Desbloqueio','Opcional'].includes(t.kind)).map(taskCard).join('');
 }else if(tab==='gear'){
  html='<h2>O que procurar agora</h2><p class="muted">Prioridades do autor. Preços e estoque não consultados.</p>'+data.purchases.map(p=>{const unlocked=p.thresholds.filter(n=>n<=s.level).at(-1);const next=p.thresholds.find(n=>n>s.level);return `<article class="card ${unlocked?'gold':''}"><span class="tag">${unlocked?'REVISAR AGORA':'EM BREVE'}</span><h3>${esc(p.name)} <small>/ ${p.en}</small></h3><strong>${esc(p.stat)}</strong><p>${esc(p.reason)}</p><p>Marcos citados: ${p.thresholds.join(' / ')}. ${next?'Próxima revisão no nível '+next+'.':'Compare as melhorias disponíveis.'}</p><button class="copy" data-copy="${p.en}">Copiar nome</button></article>`;}).join('')+'<div class="card"><h3>Antes de gastar moeda</h3><p>Compare o item atual, requisitos e perdas de defesa. Os marcos são os citados pelo autor, sem validação independente das bases e afixos. A tela não avalia seu inventário automaticamente.</p><a href="https://www.pathofexile.com/trade2" target="_blank" rel="noopener">Abrir comércio oficial ↗</a></div>';
 }else if(tab==='stats'){
  const fields=data.statFields||[]; const vals=s.stats||{};
  html='<div class="section-head"><h2>Estatísticas do personagem</h2><small>'+esc(s.statSource||'Manual')+'</small></div><p class="muted">Atualize estes valores ao trocar de equipamento. O nível é lido automaticamente do Client.txt; atributos detalhados dependem de atualização manual ou de um snapshot do PoB.</p><div class="stats-grid">'+fields.map(f=>'<label>'+esc(f.label)+'<input inputmode="numeric" type="number" min="0" max="100000" data-stat="'+f.id+'" value="'+esc(vals[f.id]??'')+'" placeholder="—"><small>'+esc(f.unit)+'</small></label>').join('')+'</div><button id="saveStats" class="primary">Salvar estatísticas</button><div class="card"><h3>Prioridades da build</h3><p>1. Resistências próximas do máximo. 2. Vida e mana suficientes para a campanha. 3. Níveis de habilidades de lacaios. 4. Velocidade de movimento.</p></div>';
 }else{
  html='<h2>Seu próximo talento</h2><article class="card gold"><span class="tag">PENDENTE DE IMPORTAÇÃO E REVISÃO</span><h3>A sequência exata ainda não está disponível</h3><p>Não há dados suficientes para indicar o próximo nó. Abra a variante do seu ato no guia ou importe o PoB em Configurar. Mesmo após importar, a ordem de alocação exige revisão: a lista de IDs não representa uma sequência de cliques.</p><a href="'+esc(data.source)+'" target="_blank" rel="noopener">Conferir árvore do autor ↗</a></article>';
  if(s.act>=2)html+='<article class="card"><h3>Transição do Ato 2</h3><p>O autor orienta refazer a árvore após ascender e estima cerca de 2.000 de ouro. Confirme custo e rota no jogo antes de remover passivas.</p></article>';
  if(s.pob){html+='<article class="card"><h3>PoB importado · '+esc(s.pob.className)+'</h3><p>'+esc(s.pob.notice)+'</p>'+s.pob.trees.map(t=>'<p><strong>'+esc(t.title)+'</strong> · '+t.nodes.length+' nós · versão '+esc(t.version)+'</p>').join('')+s.pob.skills.map(k=>'<p>'+esc(k.set)+' · '+esc(k.gems.join(' + '))+'</p>').join('')+'</article>';}
 }
 $('#content').innerHTML=html;
}
async function refresh(force=false){try{data=await api('state');mode=data.mode||'local';$('#access').hidden=true;const key=data.state.revision+data.logStatus+tab;if(force||renderKey!==key){renderKey=key;render();}}catch(e){$('#connection').textContent=e.status===401?'Acesso por chave':'Sem conexão';if(e.status===401){$('#access').hidden=false;data=null;}if(!data)$('#content').textContent=e.message;}}
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b||!data)return;tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(n=>n.classList.toggle('active',n===b));render();});
$('#content').addEventListener('change',e=>{if(e.target.dataset.task)update({task:e.target.dataset.task,done:e.target.checked});});
$('#content').addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy);toast('Nome copiado');}catch{toast('Nome para copiar: '+b.dataset.copy);}});
$('#plus').onclick=()=>data&&update({level:Math.min(100,data.state.level+1)});$('#minus').onclick=()=>data&&update({level:Math.max(1,data.state.level-1)});$('#act').onchange=e=>update({act:Number(e.target.value)});
$('#settings').onclick=async()=>{if(!data)return;$('#name').value=data.state.character;$('#log').value=data.state.logPath;$('#tracking').checked=data.state.tracking;$('#config').showModal();try{const n=await api('network');$('#network').replaceChildren(...n.urls.map(url=>{const a=document.createElement('a');a.href=url;a.textContent=url;return a;}));if(!n.urls.length)$('#network').textContent='Nenhum endereço de rede encontrado.';}catch(e){toast(e.message);}};
$('#close').onclick=()=>$('#config').close();
$('#configForm').onsubmit=async e=>{e.preventDefault();const body={character:$('#name').value.trim()};if(mode!=='cloud'){body.tracking=$('#tracking').checked;if($('#log').value&&$('#log').value!==data.state.logPath)body.logPath=$('#log').value.trim();}try{await api('state',body);toast('Configuração salva');$('#config').close();await refresh(true);}catch(err){toast(err.message);await refresh(true);}};
document.querySelector('#content').addEventListener('click',e=>{if(e.target.id==='saveStats'){const stats={};document.querySelectorAll('[data-stat]').forEach(i=>{if(i.value!=='')stats[i.dataset.stat]=Number(i.value);});update({stats,statSource:'Atualizado no overlay'});}});
$('#import').onclick=async()=>{try{await api('pob',{code:$('#pob').value});$('#pob').value='';toast('Snapshots importados; sequência de talentos ainda exige revisão.');await refresh(true);}catch(e){toast('Falha ao importar: '+e.message);}};
$('#unlock').onclick=async()=>{let value=$('#accessKey').value.trim();if(value.includes('#'))value=value.split('#').at(-1);token=value;localStorage.setItem('companion-token',token);await refresh(true);};
$('#share').onclick=async()=>{const url=location.origin+'/#'+token;try{await navigator.clipboard.writeText(url);toast('Link com chave copiado');}catch{$('#network').textContent=url;}};
try{const response=await fetch('/api/mode');if(response.ok)mode=(await response.json()).mode;}catch{}
await refresh();setInterval(()=>refresh(),3000);
