export const source = 'https://mobalytics.gg/poe-2/profile/rekkaholic-txy0q6/builds/190689e8-fe1d-4c61-acb6-de7dd2def7d6?ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C4';
export const metadata = { title: 'Navira Fracturing Djinn', author: 'rekk', checked: '19/12/2026', targetPatch: '1.0', notice: 'Build acompanhada: Navira Fracturing Djinn, 1 botão de lacaios em Chão Congelado, da variante Act 1 ao Endgame. Nomes originais ficam disponíveis para copiar e pesquisar no jogo.' };
export const tasks = [
 {id:'cold',act:1,kind:'Gema',title:'Preparar Chão Congelado',hint:'Habilidade principal de limpeza. Use-a para manter o chão congelado enquanto os lacaios avançam.',en:'Frozen Ground'},
 {id:'warrior',act:1,kind:'Gema',title:'Invocar Guerreiro Esquelético',hint:'Lacaio de linha de frente. Mantenha-o ativo para segurar os inimigos.',en:'Skeletal Warrior'},
 {id:'sniper',act:1,kind:'Gema',title:'Pegar Atirador Esquelético',hint:'Lacaio de ataque à distância. Recompensa de Renly.',en:'Skeletal Sniper'},
 {id:'spear',act:1,kind:'Gema',title:'Pegar Lança Explosiva',hint:'LanÃ§a explosiva para ajudar no começo da campanha.',en:'Explosive Spear'},
 {id:'weapon',act:1,kind:'Compra',title:'Comprar uma lança básica',hint:'Procure Hardwood Spear e um talismã baratos no vendedor.',en:'Hardwood Spear'},
 {id:'contagion',act:1,kind:'Gema',title:'Pegar Contágio',hint:'Use com Essence Drain para grupos quando essa configuração estiver disponível.',en:'Contagion'},
 {id:'swift',act:1,kind:'Suporte',title:'Pegar Swift Affliction',hint:'Suporte de dano para a configuração inicial.',en:'Swift Affliction'},
 {id:'multi',act:1,kind:'Suporte',title:'Ligar Multishot ao Atirador Esquelético',hint:'Aumenta a cobertura dos projéteis do atirador.',en:'Multishot'},
 {id:'ed',act:1,kind:'Gema',title:'Adicionar Drenagem de Essência',hint:'Use com Contágio nos grupos; confira requisitos na gema.',en:'Essence Drain'},
 {id:'bone',act:1,kind:'Gema',title:'Preparar Bonestorm para chefes',hint:'Tempestade de ossos para dano concentrado; confira os suportes da variante.',en:'Bonestorm'},
 {id:'ascend',act:2,kind:'Desbloqueio',title:'Concluir a ascendência Varashta',hint:'Confirme a conclusão antes de trocar para a configuração de Djinns.',unlock:'ascended'},
 {id:'ice-nova',act:2,kind:'Gema',title:'Adicionar Nova de Gelo',hint:'Use com os suportes da variante do ato para ampliar o congelamento.',en:'Ice Nova'},
 {id:'frost-bomb',act:2,kind:'Gema',title:'Adicionar Bomba de Gelo',hint:'Ajuda a preparar grupos de inimigos.',en:'Frost Bomb'},
 {id:'respec',act:2,kind:'Árvore',title:'Conferir e refazer a árvore do Ato 2',hint:'O autor estima cerca de 2.000 de ouro. Confirme custo e rota no jogo.',requires:['ascended']},
 {id:'kelari',act:2,kind:'Gema',title:'Montar Kelari, as Areias Contaminadas',hint:'Depois de ascender. Suportes: Concentrated Area e Brutality.',requires:['ascended'],en:'Kelari, the Tainted Sands'},
 {id:'pounce',act:2,kind:'Suporte',title:'Adicionar Pounce',hint:'Suportes: Mark for Death e Prolonged Duration.',requires:['ascended'],en:'Pounce'},
 {id:'storm',act:2,kind:'Suporte',title:'Adicionar Thunderstorm',hint:'Suportes: Living Lightning e Shock.',requires:['ascended'],en:'Thunderstorm'},
 {id:'offering',act:3,kind:'Opcional',title:'Preparar Pain Offering para chefes',hint:'Skeletal Warrior com Sacrificial Lamb II.',requires:['ascended'],en:'Pain Offering'},
 {id:'spectre',act:4,kind:'Desbloqueio',title:'Preparar Bind Spectre e capturar Quill Crab',hint:'Confira na variante do autor qual versão do caranguejo usar.',en:'Bind Spectre',unlock:'spectre'},
 {id:'navira',act:4,kind:'Gema',title:'Fazer a transição para Navira',hint:'Navira, the Last Mirage passa a ser a habilidade central da build.',requires:['ascended','spectre'],en:"Navira, the Last Mirage"}
];
export const skillSets = [
 {act:1,label:'Ato 1 — Começo',tips:['Use Chão Congelado como botão principal de limpeza.','Guerreiro Esquelético segura a frente; Atirador Esquelético causa dano à distância.','Em chefes, combine Contágio e Drenagem de Essência quando disponíveis.'],skills:['Frozen Ground','Skeletal Warrior','Skeletal Sniper','Essence Drain','Bonestorm']},
 {act:2,label:'Ato 2 — Ascendência',tips:['Conclua a ascendência antes de trocar para a configuração de Djinns.','Depois da ascendência, confira Kelari, Pounce e Thunderstorm.','Refaça a árvore somente depois de confirmar a rota e o custo.'],skills:["Kelari, the Tainted Sands",'Pounce','Thunderstorm','Ice Nova','Frost Bomb']},
 {act:3,label:'Ato 3 — Transição',tips:['Pain Offering é uma opção para chefes.','Mantenha a configuração de lacaios estável e atualize gemas ao cumprir requisitos.'],skills:['Pain Offering','Skeletal Warrior','Skeletal Frost Mage','Ravenous Swarm']},
 {act:4,label:'Ato 4 — Navira',tips:['Capture o Quill Crab e confirme Bind Spectre.','Navira, the Last Mirage é a habilidade central desta variante.','A rotação é simples: Chão Congelado, Navira e lacaios ativos.'],skills:['Navira, the Last Mirage','Bind Spectre','Skeletal Frost Mage','Skeletal Sniper','Elemental Weakness','Pain Offering']},
 {act:5,label:'Ato 5 — Consolidação',tips:['Mantenha Navira como habilidade principal.','Priorize níveis de habilidades de lacaios, vida e resistências.'],skills:['Navira, the Last Mirage','Ice Nova','Frost Bomb','Elemental Weakness']},
 {act:6,label:'Ato 6 — Final da campanha',tips:['Revise resistências e requisitos antes das áreas finais.','Depois da campanha, compare a variante Early Maps antes de trocar a árvore.'],skills:['Navira, the Last Mirage','Skeletal Warrior','Skeletal Frost Mage','Skeletal Sniper']},
 {act:7,label:'Early Maps / Endgame',tips:['Use a variante correspondente ao conteúdo atual.','Compare equipamentos e suportes com a versão do autor antes de investir moedas.'],skills:['Navira, the Last Mirage','Ice Nova','Frost Bomb','Bind Spectre']}
];
export const statFields = [
 {id:'life',label:'Vida',unit:''},{id:'energyShield',label:'Escudo de energia',unit:''},{id:'mana',label:'Mana',unit:''},
 {id:'fireRes',label:'Resistência ao fogo',unit:'%'},{id:'coldRes',label:'Resistência ao gelo',unit:'%'},{id:'lightningRes',label:'Resistência elétrica',unit:'%'},
 {id:'minionDamage',label:'Dano de lacaios',unit:'%'},{id:'movementSpeed',label:'Velocidade de movimento',unit:'%'}
];
export const purchases = [
 {id:'sceptre',name:'Cetro',en:'Sceptre',thresholds:[2,25,55],stat:'+ níveis de habilidades de lacaios',reason:'Prioridade de dano da build.'},
 {id:'helmet',name:'Elmo',en:'Helmet',thresholds:[5,41],stat:'+ níveis de habilidades de lacaios',reason:'Compare com o que você já usa.'},
 {id:'amulet',name:'Amuleto',en:'Amulet',thresholds:[5,41],stat:'+ níveis de habilidades de lacaios',reason:'Priorize níveis de gemas e vida.'},
 {id:'wand',name:'Varinha / foco',en:'Wand / Focus',thresholds:[25,55],stat:'vida, mana e resistências',reason:'Melhore sobrevivência sem perder requisitos das gemas.'}
];
export function availableTasks(state) { return tasks.filter(t=>t.act <= state.act).map(t=>({...t,done:!!state.done[t.id],blocked:(t.requires||[]).some(k=>!state.unlocks[k])})); }
export function nextTasks(state) { return availableTasks(state).filter(t=>!t.done&&!t.blocked).slice(0,3); }
