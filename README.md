# Exile Guide — POE 2

Painel de campanha em português para a build **Navira Fracturing Djinn**, de rekk, baseada em Varashta. Funciona como guia local, janela sobreposta no Windows e painel para celular.

## O que foi atualizado

- Build vinculada à variante específica do Mobalytics: Navira Fracturing Djinn, Act 1–6, Early Maps e Endgame.
- Dicas e prioridades em português, com nomes originais das gemas em botões para copiar.
- Progressão por ato com tarefas, ascendência, transição para Navira e lembretes de equipamentos.
- Aba **Estatísticas** para registrar vida, escudo, mana, resistências, dano de lacaios e velocidade de movimento.
- Nível acompanhado automaticamente pelo `Client.txt` quando o leitor está ligado e o nome do personagem foi configurado.
- Chave local persistente em `data/access-token.txt`; o link continua funcionando após reiniciar o overlay.

## Executar

Requer Node.js 22 ou superior:

```powershell
npm.cmd install
npm.cmd start
```

Abra o link com chave exibido no terminal. Em **Configurar**, informe o nome exato do personagem e selecione o arquivo `Client.txt`. O leitor processa somente novos eventos e não envia o arquivo inteiro.

Para a janela sobreposta:

```powershell
npm.cmd run overlay
```

`Ctrl+Alt+G` mostra ou oculta a janela. `Ctrl+Alt+L` alterna a passagem dos cliques para o jogo. Use o Path of Exile 2 em janela ou janela sem bordas.

## Acesso no celular

Abra **Configurar → Acesso no celular** e use um link da mesma rede Wi-Fi. O PC precisa permanecer ligado para o modo local. A mesma chave protege e compartilha o progresso entre os dispositivos.

## Limites do acompanhamento

O `Client.txt` informa nível e área, mas não expõe todos os atributos do personagem. Por isso, estatísticas detalhadas são registradas na aba **Estatísticas** e podem ser atualizadas sempre que o equipamento mudar. Ato, missões, gemas e passivas continuam exigindo confirmação no painel. A importação do PoB mostra snapshots, conjuntos de gemas e árvores, sem inventar uma ordem de talentos ou calcular DPS.

## Fonte

[Build Navira Fracturing Djinn no Mobalytics](https://mobalytics.gg/poe-2/profile/rekkaholic-txy0q6/builds/190689e8-fe1d-4c61-acb6-de7dd2def7d6?ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf=activeVariantId%2C4)

## Validação

```powershell
npm.cmd test
```
