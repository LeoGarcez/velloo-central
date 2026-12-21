# Velloo, central

Referência visual e de produto do Velloo para usar longe do Mac do Leo: fazer vídeo, montar peça, ajustar o replay para ficar igual ao app, ou só entender o que cada produto faz. Aqui não há código dos apps; há imagens, marca, catálogos e regras.

Quem atualiza é o Claude do Mac do Leo, sempre que algo muda nos produtos. No Claude Code o `git pull` é automático ao abrir a sessão; no chat do claude.ai, aperte "Sync now" (veja abaixo).

| Pasta | O que tem |
| --- | --- |
| [`produtos/`](produtos/) | O que cada produto faz, estado de cada área, decisões, o quadro de versões resumido |
| [`telas/app/CATALOGO.md`](telas/app/CATALOGO.md) | App do jogador: 165 telas e estados em 14 áreas, cada uma com imagem, código da tela, como se chega, o que aparece de cima para baixo e o que cada toque faz |
| [`telas/club/CATALOGO.md`](telas/club/CATALOGO.md) | Velloo Club: 91 telas em 12 áreas, no mesmo formato |
| [`telas/painel/CATALOGO.md`](telas/painel/CATALOGO.md) | Painel web: 183 telas em 13 áreas (incluindo as páginas públicas e o /admin), cada uma no computador e no celular, algumas também no tema escuro |
| [`componentes/`](componentes/) | Peças que se repetem, recortadas e medidas: [App](componentes/app/COMPONENTES.md) (post, cards do relógio, stickers), [Club](componentes/club/COMPONENTES.md), [painel](componentes/painel/COMPONENTES.md) |
| [`marca/`](marca/MARCA.md) | Logos, fontes, cores com o código exato, o vidro, ícones, movimento da interface |
| [`video/`](video/REGRAS.md) | Regras de todo vídeo do Velloo, a linguagem de movimento atual, o GUIA de peças, o kit de motion, as capturas em camadas, as fotos autorizadas e [como fazer no PC](video/COMO-FAZER.md) |
| [`.claude/skills/`](.claude/skills/) | As skills de vídeo do Velloo para o Claude Code: `/video` é a porta de entrada; decupar referência, função do app, corte de fala e som |
| [`replay/`](replay/APP-X-REPLAY.md) | Como o app mostra cada número do jogo e o que o replay precisa mudar para bater |

As telas foram capturadas em 21/12/2026 do código atual (não só da versão da loja), com contas de teste e dados inventados: nenhum dado de pessoa real. Por isso alguns números não batem entre telas; num vídeo, não ponha lado a lado duas telas que o público possa comparar. Cada catálogo diz o que não tem imagem e por quê.

## No chat do claude.ai

Num Projeto, adicione este repositório como conhecimento (GitHub). Antes de perguntar algo novo, aperte "Sync now" no repositório dentro do Projeto, porque ele não atualiza sozinho.

## No Claude Code

`git clone git@github.com:LeoGarcez/velloo-central.git` e abra o Claude Code dentro da pasta. Ele lê o [`CLAUDE.md`](CLAUDE.md).
