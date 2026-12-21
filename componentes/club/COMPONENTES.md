Atualizado em 21/12/2026

# Componentes do Velloo Club (visual "seco")

São as peças que se repetem no app do gestor e que aparecem em vídeo: barra de abas, cabeçalhos, a folha do "+", a mesa do dia, linhas de reserva, botões, etiquetas de situação, campos de formulário, números e gráficos, cards de torneio, linhas de pessoas e a faixa de marca.

Cada imagem foi recortada de uma captura do Club na `main` de 21/12/2026. A captura é de um iPhone de 402 × 874 pt a @2x, então **1 pt = 2 px nas imagens**. As medidas abaixo estão em **pt**, a unidade do app. Para um vídeo 1080 × 1920, multiplique por 2,69 (1080 ÷ 402).

Os dados são fictícios ("Arena Pé na Areia", Lucas Almeida, Bia Ferreira, Rafael Mello e os outros). Os avatares ficam como círculos vazios de propósito, porque não usamos rosto de ninguém. A bolinha azul com rostinho que aparece no canto de alguns recortes é a bolha do Vel, que flutua sobre toda tela logada.

A tela inteira de onde cada peça saiu está em `../../telas/club/` (ver `CATALOGO.md`). As peças do App do jogador ficam em `../app/COMPONENTES.md`: o Club tem outra pele, então não misture as duas.

---

## 0. Base do visual (vale para tudo)

O Club usa a pele **"seco"** (`src/styles/skin.js` do Club). É o mesmo desenho do painel web: chão claro, card branco com aresta cor de areia, raio curto, sem sombra, a escolha marcada numa placa petróleo e o botão de ação arredondado em ciano. Não tem o vidro nem a foto de quadra no fundo do App.

### Cores
| Papel | Valor | Onde aparece |
|---|---|---|
| Chão (fundo da página) | `#FAF6F2` | fundo de toda tela |
| Card | `#FFFFFF` + borda 1 pt `#E9E2D9` ("aresta") | cards, linhas de lista, folhas |
| Aresta forte | `#D9D0C5` | borda de campo, opção quadrada, botão secundário |
| Areia (preenchimento) | `#F3ECE4` | trilho das abas segmentadas, ladrilhos de número, botão secundário, desabilitado |
| **Ciano (ação principal)** | `#16B0C4` | botão principal, "+" da barra, aresta do escolhido, gráficos |
| **Petróleo (marca e escolha)** | `#0D5C6D` | faixa da Home, aba ativa da barra, opção marcada (texto branco), cupom, cartão da fatura |
| Cartão escolhido | fundo `#E3F5F8` + borda ciano `#16B0C4` | quadra escolhida, notificação não lida, plano em destaque |
| Texto principal | `#101828` (títulos `#1E2939`) | nomes, títulos |
| Texto de apoio | `#5D6676` | linhas de baixo, legendas, abas não ativas |
| Link | `#0B7D8F` | "Ver todos", "Novo cliente", etiqueta "Confirmada" |
| Sucesso | `#067647` (verde) | "Concluída", "Pago", números de recebido |
| Aviso | `#E17100` (laranja) | "Aguardando", "A receber", card "Acontecendo na arena" |
| Erro | `#FB2C36` (botão) / `#C10007` (texto) | "Cancelar reserva", "Vencida", "Remover" |
| Mesa do dia | horário fixo `#D8E5E8`, evento `#EEDECF`, turma barra `#8A7F72` | blocos da mesa (ver 2) |

### Cantos e espaços
- Raio: **8** (opção e campo), **12** (card), **14** (card de aviso "Acontecendo na arena"), **18** (folha que sobe), **999** (botão, chip, etiqueta, bolha do Vel).
- Margem lateral da tela: **20** (os cards têm 362 pt de largura numa tela de 402). Dentro do card, 16.

### Fontes (`src/styles/Fonts.js` e `Type` em `skin.js`; arquivos em `src/assets/fonts/` do Club)
| Papel | Família | Peso | Tamanho / linha | Detalhe |
|---|---|---|---|---|
| Título da tela (cabeçalho) | **Creato Display** | 800 | 20 / 25 | MAIÚSCULAS ("AGENDAMENTOS", "TURMAS") |
| Título de folha e de formulário | Creato Display | 800 | 22 / 26 | caixa normal ("Nova reserva", "Novo campeonato") |
| Rótulo pequeno | Creato Display | 800 | 10 / 14 | MAIÚSCULAS ("RESERVAS", "CAMPEONATO", "ÚLTIMOS 7 DIAS") |
| Números grandes | **Clash Display** | 700 | 22 (ladrilho), 30 (fatura), 44 (cupom) | "3/5", "R$ 28,67", "20% off" |
| Nome / título de card | **Serotiva** | 500–700 | 14–16 / 20–24 | "Bia Ferreira", "Beach tennis iniciante" |
| Corpo | Serotiva | 400 | 14 / 20 | — |
| Linha de apoio | Serotiva | 400 | 12 / 16 | horário, quadra, valor |
| Etiqueta (situação) | Serotiva | 600 | 12 / 16 | "Confirmada", "Aguardando" |
| Botão | Serotiva | 700 | 18 / 26 (principal), 16 (secundário) | — |
| Abas | Serotiva | 700 | 14 / 20 | — |
| Barra de abas | Serotiva | 600 | 12 / 16 | rótulo embaixo do ícone |

---

## 1. Navegação (`01-navegacao/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](01-navegacao/barra-de-abas.jpg) `barra-de-abas` | 402 × ~105 (com a área do gesto) | Barra branca presa embaixo, com fio `#E9E2D9` em cima. Home · Agora (selo laranja com número de pendências) · **"+" ciano redondo** no meio, saltando um pouco para cima · Eventos · Arena. Aba ativa em petróleo `#0D5C6D`, as outras em cinza; rótulo Serotiva 600 12 |
| ![](01-navegacao/cabecalho-de-tela-com-voltar.jpg) `cabecalho-de-tela-com-voltar` | 362 × 56 | Botão voltar redondo (‹) com borda areia, título Creato 800 20 MAIÚSCULAS e subtítulo Serotiva 12 cinza ("15 reservas · 4 pendentes"). À direita, ícones redondos de ação (calendário, "+") |
| ![](01-navegacao/cabecalho-de-folha-com-fechar.jpg) `cabecalho-de-folha-com-fechar` | 402 × ~55 | Nas telas que sobem como folha: "×" redondo à esquerda e o título em caixa normal, Creato 800 22 ("Nova reserva") |
| ![](01-navegacao/abas-segmentadas.jpg) `abas-segmentadas` | 362 × 44, raio 12 | Trilho areia `#F3ECE4`; a aba escolhida é uma placa branca com aresta, texto `#101828`; as outras em cinza `#5D6676`. Serotiva 700 14 ("Próximos · Passados") |
| ![](01-navegacao/abas-de-texto-do-torneio.jpg) `abas-de-texto-do-torneio` | 362 × 44 | O mesmo trilho, com 4 abas ("Visão geral · Inscrições · Categorias · Editar"). Com mais abas, o trilho rola para o lado (Liga, Financeiro) |
| ![](01-navegacao/folha-o-que-vamos-fazer.jpg) `folha-o-que-vamos-fazer` | 402 × ~565, raio 18 em cima | A folha do "+": puxador, "O QUE VAMOS FAZER?" (Creato 800) e "×". Cinco cards brancos com ícone numa pastilha ciano clara, título e uma linha cinza: "Convocar a galera", "Ativação relâmpago", "Nova reserva (balcão)", "Publicar no feed", "Criar com o assistente". Atrás, a tela escurece |
| ![](01-navegacao/busca.jpg) `busca` | 362 × 44, raio 12 | Campo branco com lupa e "Buscar jogador, cliente ou torneio" (Home) |
| ![](01-navegacao/bolha-do-vel.jpg) `bolha-do-vel` | 52 × 52, redonda | Rostinho do Vel (ciano com olhos e sorriso escuros) num círculo branco com aresta. Fica no canto de baixo à direita, acima da barra de abas, em toda tela logada; tocar abre o Vel |

## 2. Agenda e reservas (`02-agenda/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](02-agenda/numeros-do-agora.jpg) `numeros-do-agora` | 362 × 74 | Três ladrilhos areia lado a lado: "3/5 em quadra" (verde), "7 livres hoje" (escuro), "4 para aprovar" (laranja). Número em Clash Display 700 22 |
| ![](02-agenda/cartao-acontecendo-na-arena.jpg) `cartao-acontecendo-na-arena` | 362 × 80, raio 14 | Card branco com **borda laranja** `#E17100`: troféu numa pastilha laranja clara, título Serotiva 700 14 ("Encerrar Super 6 Pickleball"), explicação em 12 cinza e "›" |
| ![](02-agenda/mesa-do-dia.jpg) `mesa-do-dia` | 362 × ~540 | A grade do dia (aba Agora): quadras nas linhas, horas nas colunas, linha vermelha do "agora" com a hora num selo vermelho. Cada bloco tem a cor do tipo (legenda abaixo). Setas para andar a janela de horas e o dia |
| ![](02-agenda/legenda-da-mesa.jpg) `legenda-da-mesa` | 362 × ~92 | "Avulsa" (ciano claro), "Horário fixo" (petróleo claro), "Turma" (bege com barra), "Day use" (verde), "Evento" (linho), "Bloqueio" (areia); marcas: ✓ "Paga", ● laranja "A receber", ○ laranja "Pendente de confirmação", contorno petróleo "Em quadra agora", ☺ ciano "Sem cadastro" |
| ![](02-agenda/faixa-de-dias.jpg) `faixa-de-dias` | 362 × 56 | Botão "Data" com calendário e ladrilhos do dia (letra da semana em Creato 800 10, número em Serotiva 700 18). O dia escolhido fica com fundo `#E3F5F8` e borda ciano. Rola para o lado |
| ![](02-agenda/cartao-de-quadra-escolhida.jpg) `cartao-de-quadra-escolhida` | 205 × 68, raio 12 | Miniatura da quadra (logo "velloo" quando não tem foto) e o nome. Escolhido: fundo `#E3F5F8` com borda ciano. Os cards rolam para o lado |
| ![](02-agenda/linha-de-reserva-confirmada.jpg) `linha-de-reserva-confirmada` | 362 × 56, raio 12 | Avatar, nome (Serotiva 700 14), "18:00 – 19:00 · R$ 120,00" (12 cinza) e a etiqueta "Confirmada" à direita |
| ![](02-agenda/linha-de-reserva-para-aprovar.jpg) `linha-de-reserva-para-aprovar` | 362 × 100 | A mesma linha com etiqueta "Aguardando" (laranja) e dois botões: "Recusar" (areia) e "Aprovar" (ciano) |
| ![](02-agenda/linha-de-horario-livre.jpg) `linha-de-horario-livre` | 362 × 33 | Linha tracejada: "22:00 – 23:00", "Livre · R$ 120,00" e "+" num círculo ciano claro (toque = reservar ali) |
| ![](02-agenda/cartao-de-agendamento.jpg) `cartao-de-agendamento` | 362 × ~160 | Card de Agendamentos: nome, "Quadra 4 - Padel · Hoje · 19:30", valor em negrito, "Pelo app", etiqueta e os botões "Recusar" / "Aprovar" |
| ![](02-agenda/resumo-da-reserva.jpg) `resumo-da-reserva` | 362 × 263 | Topo da tela Reserva: avatar, nome, quadra e etiqueta; depois linhas "Quando / Valor / Pagamento / Origem / Jogadores" com o valor em negrito à direita |
| ![](02-agenda/escolha-de-horario.jpg) `escolha-de-horario` | 362 × 176 | "Horário" + dica; ladrilhos de hora. Ocupado: riscado e "Ocupado" em areia. Livre: branco com o preço. Escolhido: borda ciano e fundo `#E3F5F8` |

## 3. Botões e etiquetas (`03-botoes-e-etiquetas/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](03-botoes-e-etiquetas/botao-principal.jpg) `botao-principal` | 362 × 52, raio 999 | Ciano `#16B0C4`, texto escuro `#1E2939` Serotiva 700 18 ("Marcar como paga / concluída") |
| ![](03-botoes-e-etiquetas/botao-secundario.jpg) `botao-secundario` | 362 × 44, raio 999 | Areia `#F3ECE4` com aresta, texto escuro Serotiva 500 16 ("Chat") |
| ![](03-botoes-e-etiquetas/botao-perigo.jpg) `botao-perigo` | 362 × 52, raio 999 | Vermelho `#FB2C36`, texto branco Serotiva 700 18 ("Cancelar reserva") |
| ![](03-botoes-e-etiquetas/chips-de-filtro.jpg) `chips-de-filtro` | altura 38 | Pílulas brancas com aresta, Serotiva 700 14 ("Pendentes", "Aguardando pagamento", "Confirmadas"). Marcado: fundo `#E3F5F8`, borda ciano e texto `#0B7D8F`. A linha rola para o lado |
| ![](03-botoes-e-etiquetas/opcoes-esporte-marcado.jpg) `opcoes-esporte-marcado` | altura 38 | Chips de esporte no formulário da quadra; o marcado ("Beach Tennis") em ciano claro com borda ciano |
| ![](03-botoes-e-etiquetas/opcao-escolhida-petroleo.jpg) `opcao-escolhida-petroleo` | 362 × 136 | Opções quadradas (raio 8) dos formulários de criação: escolhida em **placa petróleo** `#0D5C6D` com texto branco ("Padel"); as outras brancas com aresta forte. Serotiva 600 14 |
| ![](03-botoes-e-etiquetas/etiqueta-confirmada.jpg) `etiqueta-confirmada` | ~64 × 16 de texto, pílula ~24 de altura | Fundo ciano bem claro, texto `#0B7D8F` Serotiva 600 12 |
| ![](03-botoes-e-etiquetas/etiqueta-aguardando.jpg) `etiqueta-aguardando` | idem | Fundo laranja claro, texto `#E17100` |
| ![](03-botoes-e-etiquetas/etiqueta-concluida.jpg) `etiqueta-concluida` | idem | Fundo verde claro, texto `#067647` |
| ![](03-botoes-e-etiquetas/etiqueta-vencida.jpg) `etiqueta-vencida` | idem | Fundo rosa claro, texto `#C10007` |
| ![](03-botoes-e-etiquetas/etiqueta-inscricoes-abertas.jpg) `etiqueta-inscricoes-abertas` | idem | Fundo ciano claro, texto `#0B7D8F` ("Inscrições Abertas", assim, com A maiúsculo) |
| ![](03-botoes-e-etiquetas/interruptor.jpg) `interruptor` | 362 × 79 | Linha de horário fixo com interruptor ciano ligado e "×" para excluir |

## 4. Formulários (`04-formularios/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](04-formularios/campo-com-rotulo.jpg) `campo-com-rotulo` | 362 × 70 | Rótulo Serotiva 600 13 em cima ("Nome") e campo branco com aresta forte, raio 8, exemplo em cinza ("Ex: Quadra 1, Quadra Central") |
| ![](04-formularios/campo-de-busca.jpg) `campo-de-busca` | 362 × 44, raio 12 | Campo branco com lupa ("Nome, telefone ou e-mail") |
| ![](04-formularios/escolha-de-pessoa.jpg) `escolha-de-pessoa` | 362 × 222 | "Cliente" + link "Novo cliente"; busca "Buscar cliente ou jogador do app…"; fila de avatares dos últimos clientes (Thiago, Rodrigo, Igor, Paula, Ana) e o link "Cliente sem cadastro" |
| ![](04-formularios/escolha-de-quadra.jpg) `escolha-de-quadra` | 205 × 68 | Cartão de quadra não escolhido (branco com aresta), igual ao escolhido de 2 |
| ![](04-formularios/passo-do-assistente.jpg) `passo-do-assistente` | 402 × 31 | Barrinhas de progresso (a feita em ciano) e "Passo 1 de 5 · Sobre" em 13 cinza, no topo dos formulários de criação |

## 5. Números e gráficos (`05-numeros/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](05-numeros/ladrilhos-de-numero.jpg) `ladrilhos-de-numero` | 362 × 90 | Ladrilhos areia: rótulo Creato 800 10 MAIÚSCULAS ("RESERVAS", "COBRANÇAS PAGAS"), valor Clash Display 700 22 (verde quando é dinheiro recebido) e uma linha 12 cinza. Valores grandes em 3 colunas ficam cortados ("R$ 1....") |
| ![](05-numeros/grafico-de-6-meses.jpg) `grafico-de-6-meses` | 362 × 324 | Card "Últimos 6 meses" com link "Ver tabela", total do mês em Clash Display, legenda (ciano = Reservas, laranja = Cobranças) e barras empilhadas por mês; o mês atual fica com fundo areia |
| ![](05-numeros/grafico-de-7-dias.jpg) `grafico-de-7-dias` | 362 × 156 | "ÚLTIMOS 7 DIAS": barras ciano com o valor em cima (Serotiva 600 8) e o dia embaixo ("ter … seg") |
| ![](05-numeros/cartao-da-fatura-do-velloo.jpg) `cartao-da-fatura-do-velloo` | 362 × 321 | Cartão petróleo da Taxa do Velloo: "O Velloo Club é grátis para a sua arena.", explicação dos R$ 0,47, bloco interno com "Fatura de dezembro até agora", "R$ 28,67" (Clash 30) e o botão ciano "Ver fatura" |

## 6. Torneios (`06-torneios/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](06-torneios/cartao-de-torneio.jpg) `cartao-de-torneio` | 362 × 161 | Card de Eventos: tipo em Creato 800 10 ("CAMPEONATO", "TORNEIO RÁPIDO"), etiqueta laranja "Aguardando encerramento", nome, "Beach Tennis · 1 categoria", datas e arena, e um rodapé com inscritos e "Conta no ranking da arena" |
| ![](06-torneios/cartao-de-categoria.jpg) `cartao-de-categoria` | 362 × 90 | "Feminino B", "Grupo + Chaves · Duplas · …", "8/16 duplas · terça, 29/12", etiqueta "Inscrições Abertas" e "⋮" |
| ![](06-torneios/jogo-com-placar.jpg) `jogo-com-placar` | 360 × 178 | Jogo da lista: "JOGO 1 · 19/12, 23:08", etiqueta ("W.O.", "Finalizado"), duas duplas em faixas areia; a vencedora com barra ciano à esquerda e o placar em negrito ciano |
| ![](06-torneios/jogo-na-chave.jpg) `jogo-na-chave` | 362 × 62 | Seletor de fase da chave: "‹ Semi", "Final · 1 jogo · 3/3", "›" |
| ![](06-torneios/inscricao-pendente.jpg) `inscricao-pendente` | 362 × 120 | Inscrição: dois avatares, a dupla, "Feminino B · pelo link · R$ 140,00", etiqueta "Pendente" e os botões "Cobrar" (WhatsApp) e "Marcar como pago" |
| ![](06-torneios/podio.jpg) `podio` | 362 × 302 | "FINAL" + "encerrado", troféu, três colunas: 1º amarelo (mais alta), 2º cinza, 3º laranja, com nome e "7V · +15" |
| ![](06-torneios/presenca-check-in.jpg) `presenca-check-in` | 344 × 55 | Linha do check-in: avatar, nome e botões "Presente" / "Ausente" |

## 7. Pessoas, conversas e aulas (`07-pessoas/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](07-pessoas/linha-de-jogador.jpg) `linha-de-jogador` | 344 × 62 | Avatar, nome, telefone em cinza e a pílula "No app" quando a pessoa tem o app do Velloo |
| ![](07-pessoas/linha-de-conversa.jpg) `linha-de-conversa` | 344 × 62 | Avatar, nome, última mensagem cortada, tempo ("há 38 min") e o contador ciano de não lidas |
| ![](07-pessoas/balao-de-conversa.jpg) `balao-de-conversa` | até 280 × 54 | Balão da arena: ciano com texto branco Serotiva 16 e a hora em 8; raio 12 com o canto de baixo à direita 4. O balão de quem escreve para a arena é branco com aresta, à esquerda |
| ![](07-pessoas/notificacao-nova.jpg) `notificacao-nova` | 362 × 106 | Notificação não lida: fundo `#E3F5F8`, borda ciano, ícone, "Nova reserva", texto e "há 9 min". Lida: card branco |
| ![](07-pessoas/cartao-de-avaliacao.jpg) `cartao-de-avaliacao` | 362 × 245 | Nome, data, 5 estrelas laranja, o comentário, "Sua resposta" num bloco areia, "Curtido" e "Editar resposta" |
| ![](07-pessoas/linha-de-cobranca.jpg) `linha-de-cobranca` | 362 × 90 | Aluno, "dez/2026 · vence 26/12", valor Serotiva 700 18 e etiqueta "Em aberto" |
| ![](07-pessoas/turma.jpg) `turma` | 362 × 130 | Card de turma: ícone, nome, dias e horários, quadra e professor, etiqueta "Grupo", avatares e "5 alunos de 6" |

## 8. Marca (`08-marca/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](08-marca/faixa-da-home.jpg) `faixa-da-home` | 402 × 134 | Faixa petróleo `#0D5C6D` do topo da Home: logo "velloo" branco com "CLUB", "Arena Pé na Areia" em branco 78%, botões redondos de conversa e sino (ponto laranja) |
| ![](08-marca/atalhos-da-home.jpg) `atalhos-da-home` | 362 × 262 | Grade 3 × 3 "Gestão da arena": cards brancos com ícone num círculo bege e o nome em Serotiva 600 12 |
| ![](08-marca/cupom-da-ativacao.jpg) `cupom-da-ativacao` | 362 × 129, raio 12 | Cupom da Ativação relâmpago: petróleo, "CUPOM" em Creato 800 11 espaçado, "20% off" em Clash Display 700 44 e o código ("PLAY54", muda a cada vez) |
