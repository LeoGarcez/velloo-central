# App do jogador

Atualizado em 21/12/2026. Telas, uma a uma, em [`../telas/app/CATALOGO.md`](../telas/app/CATALOGO.md).

O Velloo é o app do jogador, para iPhone e Android: rede social, jogo, torneio e relógio em Beach Tennis, Padel, Tênis e Pickleball. Nas lojas está a 1.10 (04/11); no Android também saiu a 1.11, segundo o Leo em 01/12, e no iPhone a 1.11 está a confirmar. A 1.12 está em teste e a 1.13 só existe no Android, gerada em 09/12 e não enviada. O que foi feito depois de 09/12 está pronto no código, sem build. As capturas deste repositório mostram o código atual (main), não a versão da loja.

## Barra de abas e visual

- Abas: **Início · Quadras · Explorar (centro) · Torneios · Perfil**. O Social não é aba: abre pela pílula do Social no Início.
- Visual "Vidro" (desde 11/11): a tela inteira é a foto da quadra do esporte da pessoa, que muda com a hora do dia, com a interface em vidro por cima. Texto sempre claro. Detalhes em [`../marca/MARCA.md`](../marca/MARCA.md).
- Nenhum texto abaixo de 12 pt.

## Áreas

| Área | O que a pessoa faz | Estado |
| --- | --- | --- |
| Início | Vê a quadra do esporte dela, com o Registrar no centro e o Achar jogo abaixo, os torneios em que está inscrita e uma gaveta com a semana, a meta e as tarefas. | 1.10 na loja; Vidro em teste (1.12); torneios em destaque (1.13); Início mais limpo e Velloo+ feitos depois de 15/12, sem build |
| Social, feed e posts | Posta jogo, treino, torneio ou foto (até 10 fotos), reage, comenta e responde. O Social abre um post por tela, em tela cheia. Uma IA confere as fotos antes de publicar. | Posts na loja; Social em tela cheia em teste (1.12) |
| Explorar e Achar jogo | Busca pessoas e posts em alta. No mapa vê quem procura jogo, entra num jogo aberto ou cria o seu, com lista de espera e aviso 1 hora antes. | Em teste (1.12); exigir Vrating feito depois de 09/12 |
| Quadras e reservas | Mapa das arenas e "Perto de você" até 20 km. Reserva em 4 passos, chama amigos por link, divide no PIX ou cartão, aviso 30 min antes. | Mapa e reserva na loja; link, divisão e aviso em teste (1.12) |
| Torneios e ligas | Torneio casual entre amigos; oficial criado pela arena, com inscrição da dupla ou equipe, também por link sem baixar o app. PIX, cartão ou dinheiro. Placar ao vivo. Ligas com etapas e anuidade. | Ligas na loja; placar ao vivo (1.11); inscrição por link (1.12); dinheiro, valor por equipe e anuidade (1.13) |
| Rankings | Geral, entre amigos e do grupo do chat; escada, pontos corridos e dez modelos. O jogador lança o placar e o adversário confirma. | Lista em teste (1.13); dez modelos feitos em 10/12 |
| Desafios, conquistas e XP | XP por jogo, níveis, conquistas, sequência semanal e desafio do mês. | XP na loja; desafio do mês feito, sem build |
| Vrating | Número de habilidade por esporte, separado do XP. Pode puxar o histórico da federação. Só jogo competitivo mexe nele. No cadastro, a categoria define a faixa (D vai de 1,50 a 2,49); as respostas e um vídeo mudam só os decimais. | Beta em teste (1.12); Vrating para todos feito em 17/12 |
| Perfil e confrontos | Perfil com nível, conquistas e jogos. "Todos os confrontos" com o placar contra cada adversário; depois do torneio, o confronto com imagem para o Story e revanche. | Perfil na loja; confrontos feitos em 09 e 15/12 |
| Conversas e a Vel | Chat ao vivo, grupos e pedido de mensagem. A Vel é a assistente fixa no topo das Conversas e no canto das telas em que as pessoas travam: responde sobre os jogos da pessoa, leva à tela certa e pergunta se ajudou. | Chat no Android 1.11; Vel em teste (1.12) |
| Relógio e pulseiras | Grava o jogo e conta golpes, ralis e Reset. Ver [`relogio.md`](relogio.md). | Parte na loja; resto em teste |
| Stickers e compartilhar | Stickers sem fundo para Story, WhatsApp ou galeria: jogo, treino, Reset, conquista, classificação. Do Fotos, do WhatsApp ou dos arquivos, dá para mandar foto e vídeo ao Velloo pelo Compartilhar. | Na loja; modelo único e salvar na galeria feitos |
| Planos pagos | Básico R$ 29,90, Regular R$ 49,90, Top R$ 99,90, pela assinatura da Apple ou do Google: highlights em vídeo e análise de aula. | Prontos e escondidos; esperam a IA de vídeo |
| Idiomas | Português, espanhol, inglês, italiano e francês, pela língua do celular. | Em teste (1.13) |
| Multiesporte | Quatro esportes, cada um com nível, categoria e ranking próprios. | Na loja |

## Decisões que valem para o app

- **Competição sempre grátis.** Os planos cobram só vídeo e análise.
- **Planos escondidos até a IA de vídeo existir** (vender o que não existe leva a Apple a recusar o app). **Velloo+** é o botão dos planos; hoje abre "em breve".
- **Vídeo em que a IA errou:** a pessoa usa mesmo assim (conta no plano) ou devolve (o uso volta), até 10 por mês. Não é dinheiro.
- **Selo Velloo+** junto do nome de quem assina, visto por todos; nunca nos vídeos nem nos stories.
- **"O Vrating"**, no masculino, separado do XP. A categoria é só o ponto de partida; jogo casual e desafio não mexem nele. Ajuste: até 0,5, uma vez a cada 30 dias.
- **Sem Vrating, o Achar jogo não libera.** No mapa a pessoa aparece no ponto da arena, nunca onde ela está.
- **"Tem jogo perto de você":** no máximo 1 aviso por dia e 3 por semana, nunca à noite.
- **Desafio do mês:** só jogos confirmados por outro jogador; divisão de 20 pessoas da mesma categoria.
- **Imagem para compartilhar usa o nome da pessoa**, nunca "você".
- **Confronto só avisa no reencontro**, no máximo um aviso por dia.
- **Nomes na tela:** "Raquete" (não "pala") no padel; "Reserva no app" / "Sem reserva no app"; "Sequência" no lugar de Frequência; no padel, 1ª e Profissional são uma opção só.
- **Torneio casual não conta** no ranking da arena nem no da liga.
- **Níveis de XP:** seis degraus, de 0 a 4.000 XP.
