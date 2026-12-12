export const source = 'https://mobalytics.gg/poe-2/builds/spud-the-king-varashta-minion-league-starter';
export const metadata = { title: 'Varashta · Minions', author: 'Spud the King', checked: '11/12/2026', targetPatch: '1.0', notice: 'Roteiro extraído do texto do autor. Patch exato e hotfixes não confirmados. Traduções descritivas; nomes oficiais PT-BR ainda precisam de validação. Árvore interativa e variante do link ainda não importadas.' };
// Unlocks are explicitly confirmed: a character level does not imply quest completion.
export const tasks = [
 {id:'sniper',act:1,kind:'Gema',title:'Pegar Skeletal Sniper',hint:'Atirador esquelético (descrição). Gema de Renly.',en:'Skeletal Sniper'},
 {id:'spear',act:1,kind:'Gema',title:'Pegar Explosive Spear',hint:'Lança explosiva (descrição). Gema do acampamento em Clearfell.',en:'Explosive Spear'},
 {id:'weapon',act:1,kind:'Compra',title:'Comprar uma lança básica',hint:'Procure Hardwood Spear e um talismã baratos no vendedor.',en:'Hardwood Spear'},
 {id:'contagion',act:1,kind:'Gema',title:'Pegar Contagion',hint:'Contágio (descrição). Recompensa de Mud Burrow / Devourer.',en:'Contagion'},
 {id:'swift',act:1,kind:'Suporte',title:'Pegar Swift Affliction',hint:'Recompensa de suporte da missão do Devourer.',en:'Swift Affliction'},
 {id:'multi',act:1,kind:'Suporte',title:'Ligar Multishot ao Skeletal Sniper',hint:'Suporte da cabana em Grelwood.',en:'Multishot'},
 {id:'ed',act:1,kind:'Gema',title:'Adicionar Essence Drain',hint:'Drenagem de essência (descrição). Use com Contagion nos grupos; confira requisitos na gema.',en:'Essence Drain'},
 {id:'bone',act:1,kind:'Gema',title:'Preparar Bonestorm para chefes',hint:'Tempestade de ossos (descrição). Confira a gema e os suportes na variante Act 1.',en:'Bonestorm'},
 {id:'ascend',act:2,kind:'Desbloqueio',title:'Concluir a ascendência Varashta',hint:'Confirme a conclusão antes de trocar para Djinns.',unlock:'ascended'},
 {id:'respec',act:2,kind:'Árvore',title:'Conferir e refazer a árvore do Ato 2',hint:'O autor estima cerca de 2.000 de ouro. Custo atual e sequência de nós pendentes; abra a variante Act 2.'},
 {id:'kelari',act:2,kind:'Gema',title:'Montar Kelari’s Deception',hint:'Após ascender. Suportes: Concentrated Area e Brutality.',requires:['ascended'],en:"Kelari's Deception"},
 {id:'pounce',act:2,kind:'Suporte',title:'Adicionar Pounce',hint:'Suportes: Mark for Death e Prolonged Duration.',requires:['ascended'],en:'Pounce'},
 {id:'storm',act:2,kind:'Suporte',title:'Adicionar Thunderstorm',hint:'Suportes: Living Lightning e Shock.',requires:['ascended'],en:'Thunderstorm'},
 {id:'offering',act:3,kind:'Opcional',title:'Preparar Pain Offering para chefes',hint:'Skeletal Warrior com Sacrificial Lamb I.',requires:['ascended'],en:'Pain Offering'},
 {id:'spectre',act:4,kind:'Desbloqueio',title:'Preparar Bind Spectre e capturar Quill Crab',hint:'Wak apanu / Wakapanu: confira no vídeo do autor qual variante do caranguejo usar.',en:'Bind Spectre',unlock:'spectre'},
 {id:'navira',act:4,kind:'Gema',title:'Conferir a transição para Navira',hint:'Depende do espectro e dos suportes do vídeo; configuração completa ainda precisa de validação.',requires:['ascended','spectre'],en:"Navira's Fracturing"}
];
export const purchases = [
 {id:'sceptre',name:'Cetro',en:'Sceptre',thresholds:[2,25,55],stat:'+ níveis de habilidades de lacaios',reason:'Prioridade de dano indicada pelo autor.'},
 {id:'helmet',name:'Elmo',en:'Helmet',thresholds:[5,41],stat:'+ níveis de habilidades de lacaios',reason:'Compare com o que você já usa; confira o nível do item.'},
 {id:'amulet',name:'Amuleto',en:'Amulet',thresholds:[5,41],stat:'+ níveis de habilidades de lacaios',reason:'Os marcos do autor não garantem o modificador em qualquer base.'}
];
export function availableTasks(state) {
 return tasks.filter(t=>t.act <= state.act).map(t=>({...t,done:!!state.done[t.id],blocked:(t.requires||[]).some(k=>!state.unlocks[k])}));
}
export function nextTasks(state) { return availableTasks(state).filter(t=>!t.done&&!t.blocked).slice(0,3); }
