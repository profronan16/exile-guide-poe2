# Exile Guide — POE 2

Repositório público: https://github.com/profronan16/exile-guide-poe2

Para usar em outro computador, instale Node.js 22 ou superior, baixe este repositório em **Code → Download ZIP**, extraia e execute `npm.cmd install` na pasta. Para acompanhar o nível no painel online, abra `Sincronizar-Online.cmd` e informe seu link privado com chave. A chave não está incluída no repositório.

Painel de campanha em português para a build Varashta de Spud the King. Aplicação local com interface para celular e janela sobreposta opcional no Windows.

## Versão online

A versão hospedada usa um banco D1 para compartilhar o progresso. O endereço sem chave mostra apenas uma tela de acesso. A chave vem no fragmento do link, é removida da barra ao carregar e fica salva neste navegador. Quem recebe o link pode consultar e editar o progresso. As APIs validam a chave no servidor; alterações de telas desatualizadas são rejeitadas para evitar sobrescrever mudanças de outro dispositivo. O site não publica inventário, caminhos locais ou o arquivo de log.

Abra o link completo no celular e use **Configurar → Copiar link com chave** para compartilhar. Não é necessário manter o PC ligado para consultar o guia ou marcar etapas. Após criar o personagem, informe o nome exato em **Configurar**.

Para nível automático, execute **Sincronizar-Online.cmd** no PC. Na primeira execução, cole o link completo e confirme o caminho do log. O leitor envia apenas nome configurado, nível, área e um sinal de conexão; não envia o arquivo inteiro. Apenas eventos novos são processados. O ato e as missões continuam manuais. A chave e o caminho ficam em `data/online-sync.json`, ignorado pelo Git. Para refazer o pareamento: `Sincronizar-Online.cmd --configurar`.

Código hospedado: `worker/index.mjs`; build: `npm.cmd run build:cloud`; migração: `drizzle/0000_companion.sql`. A variável secreta `APP_ACCESS_KEY` é configurada na hospedagem, sem valor no código. O modo local continua separado e não compartilha seu estado automaticamente com a versão online.

## Executar

Requer Node.js 22 ou superior. Na pasta deste projeto:

```powershell
npm.cmd install
npm.cmd start
```

Abra o link com chave exibido no terminal. Em **Configurar**, informe nome exato, nível/ato na tela principal e o caminho de `Client.txt`. O log só passa a ser lido ao habilitar o acompanhamento. Histórico anterior é ignorado. Novos níveis são filtrados por nome; área não identifica personagem e é apenas informativa. Ato, missões e desbloqueios exigem confirmação manual.

### Sobreposição

```powershell
npm.cmd run overlay
```

O aplicativo inicia seu próprio servidor: encerre `npm start` antes de usar a sobreposição na porta padrão. Use PoE 2 em janela ou janela sem bordas. `Ctrl+Alt+G` mostra/oculta a janela; `Ctrl+Alt+L` alterna a passagem dos cliques para o jogo. A barra de título permite arrastar, minimizar e fechar. Tela cheia exclusiva pode ocultar a janela. Não há leitura de memória, injeção ou comandos enviados ao jogo.

### Celular

No PC, abra **Configurar → Acesso no celular**. Use um dos links no celular conectado à mesma rede. Mantenha o PC ligado e o processo aberto. Se o Windows bloquear a conexão, libere Node apenas na rede privada. Não foi criada regra de firewall automaticamente. Não exponha a porta à internet. A chave muda a cada inicialização; os dispositivos compartilham o estado persistido no PC. Não há nuvem nem uso remoto fora da rede.

## Escopo e lacunas

- Checklist por ato, três próximas ações, lembretes de equipamento por nível, nomes em inglês para busca e explicações em português.
- Sem preços inventados, compra automática ou avaliação automática de itens equipados.
- Dados de texto do guia, consultados em 11/12/2026. O link usa uma variante específica, mas seu ID não foi resolvido: o painel segue a seção narrativa e não confirma os dados interativos de cada variante.
- Os marcos 2/25/55 para cetro e 5/41 para elmo/amuleto são alegações do autor. Não representam garantia de afixo em qualquer item desse nível.
- Traduções de habilidades são descrições, não nomes oficiais validados do cliente em português.
- Importação de código PoB comprimido base64 ou XML: classe, conjuntos de habilidades e snapshots de árvores. Não aceita URL pobb.in. Não calcula DPS, não desenha a árvore e não converte IDs em ordem de talentos. Próximo passo: obter a exportação da build e revisar uma sequência explícita por etapa, com dados de nós do PoB e localização PT-BR.
- Ato 4 tem apenas o lembrete de transição, com necessidade de conferir vídeo/suportes. Atos 5 e 6 não têm roteiro específico publicado no texto consultado.
- Patch alvo do guia: 1.0. O anúncio oficial confirma o lançamento em 11/12; hotfix exato ativo não foi confirmado. A compatibilidade do guia não é um teste da build no jogo.
- O log instalado foi localizado, mas nenhum personagem atual foi presumido a partir dele. Parser cobre exemplos inglês/português, sem comprovar todos os formatos do cliente atual.

## Validação

```powershell
npm.cmd test
```

Testes cobrem identidade do personagem, nível de área, bloqueio de transição, decodificação PoB, autenticação, limites de estado, persistência e leitura incremental do log. A validação de jogo real exige subir um nível com o personagem configurado.

## Fontes

- Guia do autor: https://mobalytics.gg/poe-2/builds/spud-the-king-varashta-minion-league-starter
- PoB 2, planejador offline e referência de formato: https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2
- Import/export: https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/dev/src/Classes/ImportTab.lua
- Referência técnica de Client.txt: https://github.com/maluramichael/poe2overlay
- API de janela: https://www.electronjs.org/docs/latest/api/browser-window
- Lançamento: https://pathofexile2.com/br/news/1425

Implementação própria. Nenhum código ou imagem de terceiros foi copiado. PoB é referência de interoperabilidade; não está embutido como motor de cálculos.
