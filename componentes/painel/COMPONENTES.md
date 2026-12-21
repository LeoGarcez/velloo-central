Atualizado em 21/12/2026

# Componentes do painel web do Velloo (visual "areia e água")

São as peças que se repetem no painel do gestor e que aparecem em vídeo: barra de cima, cabeçalho e barra de baixo do celular, menus "Criar", "Avisos" e "Menu da arena", busca rápida, faixa do dia e números do Início, a mesa do dia (quadras × horas), a folha de uma reserva, o modal "Nova reserva", botões, abas, campos, avisos, tabelas, o cartão de turma, os cartões de torneio, a chave (grupo, jogo, mata-mata), o pódio, a mesa ao vivo e o telão (painel da TV).

Cada imagem foi recortada de uma captura do painel na `main` publicada em 21/12/2026 (a mesma do catálogo de telas). As capturas de computador são de uma tela de **1440 × 900 px a 2x** e as de celular de **402 × 874 px a 2x**, então **1 px da medida = 2 px na imagem**. As medidas abaixo estão em px do navegador (a unidade do código). Para um vídeo 1920 × 1080 com o painel ocupando a tela inteira, multiplique por 1,33 (1920 ÷ 1440).

Os dados são fictícios ("Arena Pé na Areia", Diego Martins, Bia Ferreira, Bruno Lima, Caio Almeida e os outros). Os avatares são círculos com as iniciais, de propósito. A bolinha com rostinho no canto de algumas peças é a bolha do Vel, o assistente.

A tela inteira de onde cada peça saiu está em `../../telas/painel/` (ver `CATALOGO.md`). O Velloo Club tem as peças dele em `../club/COMPONENTES.md`: é o mesmo desenho (chão bege, card branco com borda areia, ciano de ação, petróleo de marca), mas o painel usa outras fontes no corpo (DM Sans) e outra navegação.

---

## 0. Base do visual (vale para tudo)

Os valores vêm de `src/styles/global.css` do painel (variáveis `--...`). Tema claro primeiro; o escuro está na última coluna.

### Cores
| Papel | Claro | Escuro | Onde aparece |
|---|---|---|---|
| Chão (fundo da página) | `#FAF6F2` | `#07141C` | fundo de toda tela; atrás do conteúdo há um brilho suave (`--page-glow`) |
| Card | `#FFFFFF` + borda 1 px `#E9E2D9` | `#0E1E2A` + borda `#172A37` | cards, mesa, tabelas, menus |
| Borda forte | `#D9D0C5` (botão secundário mede `#CFC6BB`) | `#24404F` | botão branco, campos |
| Areia (preenchimento) | `#F3ECE4` | `#13252F` | trilho das abas segmentadas, filtros |
| Cinza claro | `#F6F2ED` | `#13252F` | aba de seção ativa, trilhos |
| **Ciano (ação)** | `#16B0C4` | `#4FD4E3` | botão principal, "+ Criar", barras de progresso |
| Texto sobre o ciano | `#06222C` (petróleo quase preto, não branco) | igual | texto de todo botão ciano |
| Ciano como texto | `#0B7D8F` | `#5FDCEA` | links, "Reservar", número de aba |
| Ciano clarinho (escolhido) | `#E3F5F8` | ciano a 12% | cartão escolhido, avatar de iniciais, linha em foco |
| **Petróleo (marca)** | `#0D5C6D` | — | cabeçalho do celular, ilha da barra de cima |
| Petróleo escuro (cartão de torneio) | `#0B1D2A` | `#07141C` | cartões "Acontecendo hoje" e grade de torneios |
| Texto principal | `#101828` (títulos `#1E2939`) | `#EEF3F6` | nomes, títulos |
| Texto de apoio | `#5D6676` | `#8EA3B1` | linhas de baixo, legendas, abas não ativas |
| Sucesso | `#067647` texto, bolinha `#12A150` | — | "Paga", "Confirmada", "Ativa" |
| Aviso | `#E17100` (fundo do aviso `#FDF1E2`) | — | "A receber", "4 torneios aguardando encerramento." |
| Erro | `#B42318` (claro) / `#FF6467` (escuro); vermelho de campo obrigatório `#FB2C36` | — | "Cancelar reserva", "*" dos campos |
| Telão (painel da TV) | sempre escuro: fundo `#0B1220`, cartão `#0B1220` com borda `#25324A`, cabeçalho `#131C2E`, texto `#F1F5F9`, apoio `#9AA7BD` | — | `/tournaments/:id/painel` e `/p/painel/:id` |

### Cantos, sombras e espaços (hierarquia de 3 níveis)
- **Painel** (Card, mesa, tabelas, números): raio **16** (`--radius-panel`), borda 1 px areia, sombra quase invisível `0 1px 2px rgba(17,24,40,.03)`.
- **Item** (jogo da chave, pódio, linhas): raio **10** (`--radius-item`) com borda areia.
- **Chip** (etiqueta pequena): raio **6** (`--radius-chip`).
- **Botões e abas segmentadas**: raio **8** medido na tela (o guia do código fala em "pílula", mas o botão do kit que vai ao ar tem canto de 8). Pílula de verdade (`999`) só na bolha do Vel, no "+ Criar" e nas etiquetas redondas.
- **Menus e folhas que flutuam**: raio 12 a 16 (menus) e 24 (folha lateral e modal), sombra mais forte `0 8px 24px rgba(17,24,40,.12)` (menus) e `0 24px 60px rgba(6,34,44,.3)` (modal, folha, busca).
- Largura útil da página no computador: **1256 px** (92 px de margem de cada lado numa tela de 1440). No celular, margem de 16.

### Fontes
| Papel | Família | Peso | Tamanho | Exemplo |
|---|---|---|---|---|
| Título da página | **Creato Display** | 700 | 34 | "Aulas", "Agenda" |
| Título de modal | Creato Display | 700 | 24–26 | "Nova reserva", "Diego Martins" |
| Números grandes | Creato Display | 700 | 52 (dia "21"), 28–30 (KPI "33%", "Hoje"), 24 (números da página) | "21 dez", "R$ 2.215" |
| Título de card | Creato Display | 700 | 17–20 | "Beach tennis iniciante", "Próximos passos", "Grupo A" |
| Saudação | Creato Display | 400 | 22 | "Boa noite, Arena." |
| Corpo | **DM Sans** | 400 | 14–15 | textos, campos |
| Rótulo de número e de campo | DM Sans | 600 | 12–14 | "Ocupação hoje", "Nome" |
| Abas da seção | DM Sans | 600 ativa / 500 | 17 | "Turmas", "Aulas avulsas" |
| Menu da barra de cima | DM Sans | 600 ativo / 500 | 15 | "Início", "Agenda" |
| Botão | DM Sans | 600 | 15 | "Nova turma" |
| Barra de baixo do celular | DM Sans | 600 | 11 | "Início" |
| Telão | Creato Display 800 (títulos), DM Sans 700 (nomes 21,6) | — | — | "Em quadra", "Bruno Lima / Caio Almeida" |

Os arquivos das fontes ficam em `public/fonts` do painel (Creato Display só no peso 700; DM Sans variável). O botão "Voltar" e o "×" do telão saem em Arial (fonte do sistema), um pequeno descuido do código.

---

## 1. Navegação (`01-navegacao/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](01-navegacao/barra-de-cima-desktop.jpg) `barra-de-cima-desktop.jpg` | 1440 × 80 | Faixa do topo no computador. À esquerda o logo "velloo club" petróleo. No meio, uma "ilha" petróleo `#0D5C6D` com as abas **Início · Agenda · Aulas · Competições · Pessoas · Social · Financeiro** (DM Sans 15; a aba ativa vira uma placa branca com texto petróleo). À direita: sino com a pastilha laranja de não lidos ("3", nome "Avisos"), botão ciano "+ Criar" e o menu da arena (logo da arena, "Arena Pé na Areia", seta). |
| ![](01-navegacao/barra-de-cima-desktop-escuro.jpg) `barra-de-cima-desktop-escuro.jpg` | 1440 × 80 | A mesma no tema escuro: a ilha vira `#0E1E2A`, o texto ativo fica branco e o ciano sobe para `#4FD4E3`. |
| ![](01-navegacao/cabecalho-celular.jpg) `cabecalho-celular.jpg` | 402 × 56 | Cabeçalho do celular, petróleo `#0D5C6D`: logo branco "velloo club", e à direita o "+" ciano claro `#4FD4E3` (nome "Criar"), o sino com "3" e o avatar da arena (abre o "Menu da arena"). Em algumas telas aparece também a lupa. |
| ![](01-navegacao/barra-de-baixo-celular.jpg) `barra-de-baixo-celular.jpg` | 402 × 66 | Barra de baixo do celular, branca com borda areia em cima e sombra para cima: **Início · Agenda · Aulas · Competições · Menu** (ícone fino + rótulo DM Sans 11; a aba ativa fica ciano `#16B0C4`) e, no fim, a bolha do Vel. |
| ![](01-navegacao/barra-de-baixo-celular-escuro.jpg) `barra-de-baixo-celular-escuro.jpg` | 402 × 66 | A mesma no escuro (`#0E1E2A`, ativo `#4FD4E3`). |
| ![](01-navegacao/menu-criar.jpg) `menu-criar.jpg` | 304 × 493, raio 12 | Menu do "+ Criar": Reserva ("Balcão ou cliente do app"), Turma, Torneio, Liga, Ranking, separador, Cliente, Ativação relâmpago, Publicação no feed. Cada item com ícone, nome (DM Sans 15) e linha de apoio cinza (13). |
| ![](01-navegacao/menu-da-arena.jpg) `menu-da-arena.jpg` | 348 × 483, raio 16 | Menu da arena: "Arena Pé na Areia" no topo, Configurações, Taxa do Velloo, Copiar link de reserva, Mapa do painel, Baixar o app Velloo Club, Tema escuro, Ajuda e suporte, Sair. |
| ![](01-navegacao/avisos.jpg) `avisos.jpg` | 352 × 480, raio 12 | Painel de "Avisos" (o sino): título, link "Marcar todas como lidas", e a lista (não lidas com fundo ciano a 8%): "Nova reserva", "Inscrição no torneio", "Mensalidade paga", "Chamada feita"... |
| ![](01-navegacao/busca-rapida.jpg) `busca-rapida.jpg` | 640 × 141, raio 24 | A busca rápida (⌘K): caixa "Clientes, jogadores, torneios, ligas..." com "Esc fecha" e a dica "Digite pelo menos 2 letras...". Flutua no centro com sombra forte. |
| ![](01-navegacao/cabecalho-da-pagina.jpg) `cabecalho-da-pagina.jpg` | 1256 × 116 | Cabeçalho de página (`PageHeader`): título Creato 34 ("Aulas") com o traço ciano de 2 px embaixo (a "linha de quadra"), a busca geral "Buscar cliente, jogador ou torneio" com a etiqueta "⌘K", e as ações à direita (engrenagem, "+ Aula avulsa" branco, "+ Nova turma" ciano). |
| ![](01-navegacao/abas-da-secao.jpg) `abas-da-secao.jpg` | 1256 × 45 | Abas da seção, embaixo do título: ícone + nome (DM Sans 17) + número em pastilha. A ativa tem texto escuro e sublinhado ciano; as outras, cinza. |
| ![](01-navegacao/bolha-do-vel.jpg) `bolha-do-vel.jpg` | 50 × 50, pílula | A bolha do Vel (assistente): círculo branco com borda areia e sombra, o rostinho ciano dentro. Fica presa no canto de baixo à direita em toda tela logada. |

## 2. Início e mesa do dia (`02-inicio/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](02-inicio/faixa-do-dia.jpg) `faixa-do-dia.jpg` | 1256 × 93 | Faixa do dia do Início: "Boa noite, Arena." (Creato 22, peso normal), "Hoje" e o dia grande "21" (Creato 52) com "dez", as setas de dia em pílula, a busca e as ações "Novo cliente" e "Bloquear horário". |
| ![](02-inicio/seletor-de-dia.jpg) `seletor-de-dia.jpg` | 278 × 49 | O seletor de dia da Agenda: setas brancas e, no meio, "Hoje" (Creato 30) com "segunda, 21 de dezembro" embaixo. Tocar no nome abre o calendário do navegador. |
| ![](02-inicio/numeros-do-dia.jpg) `numeros-do-dia.jpg` | 1256 × 152 | Os quatro números do dia: "Ocupação hoje 33%" (com barra), "Receita prevista hoje R$ 2.215", "Reservas hoje 19" e "Em quadra agora 5/6". |
| ![](02-inicio/numero-do-dia-um.jpg) `numero-do-dia-um.jpg` | 305 × 152, raio 16 | Um número sozinho: rótulo DM Sans 600 12 cinza, número Creato 28, barra ciano, linha de apoio 12. |
| ![](02-inicio/mesa-do-dia.jpg) `mesa-do-dia.jpg` | 1256 × 482, raio 16 | **A mesa do dia** (quadras × horas), a peça mais usada em vídeo. Coluna das quadras à esquerda (nome DM Sans 600 15 + esporte), régua de horas em cima (12:00 a 22:00, "‹ Manhã" para ver a manhã), a linha vermelha do agora com a etiqueta "18:30", e os blocos. Avulsa = ciano claro com barrinha ciano; horário fixo = cinza-azulado; turma = barra cinza-escura; evento e jogo da casa = bege; bloqueio = listrado bege ("Troca do vidro · Bloqueio"). Marcas: ✓ paga, bolinha laranja a receber, bolinha vazada pendente; borda petróleo grossa = em quadra agora. Legenda embaixo. |
| ![](02-inicio/mesa-do-dia-escuro.jpg) `mesa-do-dia-escuro.jpg` | 1256 × 482 | A mesma no escuro. |
| ![](02-inicio/mesa-do-dia-celular.jpg) `mesa-do-dia-celular.jpg` | 370 × 537 | A mesa no celular: rola de lado; abre no começo da tarde, então a linha do agora e a noite ficam fora da tela até rolar (ver Observações do catálogo, 02.1). |
| ![](02-inicio/linha-da-quadra-na-mesa.jpg) `linha-da-quadra-na-mesa.jpg` | 1214 × 57 | Uma linha da mesa: "Quadra 1 - Areia / Beach Tennis" e os blocos do dia (Gustavo R., Bia F. em quadra, Diego M., Rafael M. pendente, Fernanda). |
| ![](04-kit/bloco-de-reserva.jpg) `../04-kit/bloco-de-reserva.jpg` | 91 × 48, raio 8 | Um bloco de reserva: nome curto (DM Sans 600 12) e situação ("Em quadra"), ✓ de pago no canto, borda petróleo de "em quadra agora". |
| ![](04-kit/dia-da-mesa-com-legenda.jpg) `../04-kit/dia-da-mesa-com-legenda.jpg` | 922 × 20 | A legenda da mesa: Avulsa, Horário fixo, Turma, Day use, Evento, Bloqueio. |

## 3. Agenda (`03-agenda/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](03-agenda/agenda-do-dia.jpg) `agenda-do-dia.jpg` | 1256 × 868 | A Agenda do dia inteira: título, abas da seção (Agenda / Horários fixos / Day use e diárias / Jogos da casa), seletor de dia, números do dia, aviso "3 reservas esperam aprovação", a mesa e a coluna "Livres pra divulgar". |
| ![](03-agenda/menu-novo.jpg) `menu-novo.jpg` | 260 × 252, raio 16 | Menu do botão "Novo" da Agenda: Reserva avulsa ("Um horário para um cliente"), Horário fixo, Day use, Bloqueio. |
| ![](03-agenda/modal-nova-reserva.jpg) `modal-nova-reserva.jpg` | 600 × 780, raio 24 | Modal "Nova reserva": Cliente (busca por nome ou WhatsApp, "Cliente sem cadastro"), Quadra (com a foto), Dia, Início, Duração (1h / 2h / 3h / Outra), Cupom, Pagamento (No local / Pelo app), botões "Voltar" e "Confirmar reserva". |
| ![](03-agenda/folha-da-reserva.jpg) `folha-da-reserva.jpg` | 460 × 900, raio 24 à esquerda | Folha lateral de uma reserva (abre da direita): situação "Confirmada", nome grande "Diego Martins", Quadra / Horário / Valor / Origem, "Quem joga", "Histórico", e embaixo "Receber R$ 120,00" (ciano), "Reagendar", "WhatsApp" e "Cancelar reserva" (vermelho). |
| ![](03-agenda/folha-da-reserva-celular.jpg) `folha-da-reserva-celular.jpg` | 402 × 874 | A mesma folha no celular, em tela cheia. |

## 4. Kit (botões, abas, campos, avisos, tabelas) (`04-kit/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](04-kit/botao-principal.jpg) `botao-principal.jpg` | 151 × 44, raio 8 | Botão principal: fundo ciano `#16B0C4`, texto petróleo `#06222C` DM Sans 600 15, ícone "+" à esquerda ("Nova turma"). |
| ![](04-kit/botao-secundario.jpg) `botao-secundario.jpg` | 149 × 44, raio 8 | Botão secundário: branco com borda `#CFC6BB`, texto `#101828` ("Aula avulsa"). |
| ![](04-kit/abas-segmentadas.jpg) `abas-segmentadas.jpg` | 276 × 46, raio 8 | Abas segmentadas: trilho areia `#F3ECE4`, a escolhida vira uma placa branca ("Ativas / Pausadas / Arquivadas"). |
| ![](04-kit/abas-com-contagem.jpg) `abas-com-contagem.jpg` | 477 × 46 | As mesmas com número ao lado ("Próximos 11 / Acontecendo 2 / Encerrados 16 / Rascunhos"). |
| ![](04-kit/numeros-da-pagina.jpg) `numeros-da-pagina.jpg` | 1256 × 56 | Fileira de números de uma página (`Stats`): número Creato 24 em cima, rótulo cinza 14 embaixo, separados por traço fino ("4 turmas · 17 alunos · 2 reposições a agendar · R$ 600 vencido"). |
| ![](04-kit/passos-do-formulario.jpg) `passos-do-formulario.jpg` | 1256 × 28 | Passos de um formulário longo (`Stepper`): bolinha numerada (a atual ciano), nome do passo e linha até o próximo ("Sobre · Categorias · Inscrições e valores · Premiação e equipe · Revisar"). |
| ![](04-kit/campo-de-texto.jpg) `campo-de-texto.jpg` | 830 × 77 | Campo de texto: rótulo DM Sans 600 14 com "*" vermelho, caixa branca com borda areia e exemplo apagado ("Ex.: Open de Verão"). |
| ![](04-kit/cartoes-de-opcao.jpg) `cartoes-de-opcao.jpg` | 782 × 155 | Opções em cartão com bolinha de escolha: a marcada ganha fundo ciano a 8% e borda ciano ("Qualquer participante" / "Só a arena (organizador)"). |
| ![](04-kit/aviso.jpg) `aviso.jpg` | 1256 × 64, raio 14 | Aviso de atenção: fundo `#FDF1E2`, triângulo, texto ("4 torneios aguardando encerramento.") e botão branco "Ver". |
| ![](04-kit/estado-vazio.jpg) `estado-vazio.jpg` | 1256 × 266, raio 16 | Estado vazio (`EmptyState`): desenho de uma quadra vista de cima, título Creato 20 ("Nenhuma aula avulsa marcada") e dica cinza. |
| ![](04-kit/etiqueta-de-situacao.jpg) `etiqueta-de-situacao.jpg` | 45 × 24 | Etiqueta de situação (`StatusDot`): bolinha colorida + palavra ("Paga" em verde). As outras cores: laranja (a receber, pendente), vermelho (cancelada, vencida), ciano (informação). |
| ![](04-kit/tabela.jpg) `tabela.jpg` | 1230 × 1647 | Tabela de lista (Clientes): cabeçalho cinza, avatar de iniciais em ciano clarinho, nome DM Sans 600 15, linha de apoio, colunas WhatsApp / Conta / Última reserva / Plano, "..." no fim da linha. |
| ![](04-kit/tabela-escuro.jpg) `tabela-escuro.jpg` | 1230 × 1647 | A mesma no escuro. |
| ![](04-kit/tabela-celular-cartao.jpg) `tabela-celular-cartao.jpg` | 360 × 169 | No celular cada linha vira um cartão: avatar, nome, "desde 10/09/2026", e os campos em pares rótulo/valor. |

## 5. Aulas (`05-aulas/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](05-aulas/cartao-de-turma.jpg) `cartao-de-turma.jpg` | 408 × 285, raio 16 | Cartão de turma: esporte em caixa alta ("BEACH TENNIS"), nome Creato 19, dias e horário, quadra, professor, "Vagas 5/6" com barra ciano, e embaixo a situação ("Em atraso: Larissa Moura" em laranja) e o botão "Chamada". |
| ![](05-aulas/planilha-de-presenca.jpg) `planilha-de-presenca.jpg` | 1206 × 359 | Planilha de presença da turma: alunos nas linhas, dias de aula nas colunas (quadradinhos que viram P / F / J / R), e a coluna "Presença". |

## 6. Torneios, mesa e telão (`06-torneios/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](06-torneios/cartao-acontecendo-hoje.jpg) `cartao-acontecendo-hoje.jpg` | 1256 × 84 | Cartão "Acontecendo hoje" da lista de torneios: faixa petróleo escuro `#0B1D2A`, bolinha ciano + "Acontecendo hoje", nome Creato 24 branco ("Copa Pé na Areia"), resumo e o botão ciano "Abrir a mesa" com raio. |
| ![](06-torneios/cartao-de-torneio.jpg) `cartao-de-torneio.jpg` | 406 × 144 | Topo de um cartão da grade de torneios: petróleo escuro com brilho, nome Creato 18 e data em branco. |
| ![](06-torneios/proximos-passos.jpg) `proximos-passos.jpg` | 832 × 371, raio 16 | "Próximos passos" da Visão geral do torneio: "1 de 4", cada passo com bolinha (verde feita, vazia por fazer), nome, explicação e ação ("Divulgar"). |
| ![](06-torneios/recebido-por-forma.jpg) `recebido-por-forma.jpg` | 400 × 396, raio 16 | "Recebido por forma de pagamento": barra empilhada e as linhas "Pix pelo app R$ 700", "Cartão pelo app R$ 280", "Balcão R$ 140", "Pendente R$ 1.120" (vermelho) e "Cobrar 16 pelo WhatsApp". |
| ![](06-torneios/grupo-da-chave.jpg) `grupo-da-chave.jpg` | 316 × 345, raio 10 | Tabela de um grupo: "Grupo A", colunas Dupla / J / V / Saldo. |
| ![](06-torneios/jogo-da-chave.jpg) `jogo-da-chave.jpg` | 276 × 102, raio 10 | Um jogo da chave: vencedora em negrito, perdedora em cinza, placar Creato ("6/4"). |
| ![](06-torneios/mata-mata.jpg) `mata-mata.jpg` | 568 × 224 | O mata-mata (semi e final) com os jogos em cartões ligados. |
| ![](06-torneios/podio.jpg) `podio.jpg` | 292 × 199, raio 10 | Pódio de uma categoria ("Masculino B"): medalhas ouro, prata e bronze (emoji) e as duplas. |
| ![](06-torneios/jogo-rapido-placar.jpg) `jogo-rapido-placar.jpg` | 800 × 495, raio 12 | Classificação do jogo rápido (Super 8): posição (1º, 2º e 3º com fundo dourado, prata, bronze), jogador e as colunas de jogos, vitórias, games. |
| ![](06-torneios/mesa-quadras.jpg) `mesa-quadras.jpg` | 694 × 465 | **Mesa ao vivo**, coluna "Quadras": uma linha por quadra. Na captura, a Quadra 1 - Areia tem jogo rolando ("Bruno Lima / Caio Almeida" × "Diego Martins / Enzo Moura", "Masc. C · Grupo A · 16 min", botão "Lançar placar"); as outras dizem "Livre agora / Nenhum jogo pronto na fila"; a Quadra 3 está "Fora de uso". |
| ![](06-torneios/mesa-quadra-um.jpg) `mesa-quadra-um.jpg` | 694 × 98 | Só a linha da quadra com jogo. |
| ![](06-torneios/mesa-fila.jpg) `mesa-fila.jpg` | 438 × 263 | "Fila de jogos" da mesa: "Ainda não dá" e cada jogo com o motivo em laranja ("Grupo A tem 3 jogos abertos", "Bruno Lima está na Quadra 1 - Areia"). |
| ![](06-torneios/mesa-escuro.jpg) `mesa-escuro.jpg` | 1256 × 565 | A mesa inteira (quadras + fila) no escuro. |
| ![](06-torneios/tv-cabecalho.jpg) `tv-cabecalho.jpg` | 1440 × 89 | Cabeçalho do telão: "Voltar", nome do torneio Creato 800, arena, a escolha de vista ("Chaves e grupos" / "Quadras") e o selo "AO VIVO" com bolinha. |
| ![](06-torneios/tv-cartao-de-jogo.jpg) `tv-cartao-de-jogo.jpg` | 382 × 123, raio 9,6 | Cartão de jogo do telão: categoria e fase, quadra em vermelho-rosado ("Quadra 1 - Areia"), as duplas em DM Sans 700 21,6 com "vs" entre elas, barra vermelha à esquerda (em quadra). |
| ![](06-torneios/tv-telao-inteiro.jpg) `tv-telao-inteiro.jpg` | 1440 × 811 | O telão inteiro: à esquerda os painéis "EM QUADRA" (verde), "A SEGUIR" (amarelo) e "ÚLTIMOS RESULTADOS"; à direita os grupos e a fase eliminatória. Sempre escuro (não tem versão clara). |

---

## O que não tem recorte

- **Folhas e modais de torneio** (chamar jogo, lançar placar, gerar jogos, encerrar categoria): aparecem inteiros nas telas do catálogo (05.26 e 12.20 a 12.24); não foram recortados à parte.
- **Peças das páginas públicas** (folha de reserva da arena, PIX, cartões de horário `.pa-tchip`): estão nas telas 12.1 a 12.3 do catálogo.
- **Peças do /admin**: é ferramenta interna, não entra em vídeo.
- **Toast** ("Publicado.", "Salvo."): só aparece depois de gravar, e a captura não grava nada.

## Como refazer

Os recortes saem de `~/velloo-hq/testes/central/painel/comp.mjs` (lista em `comps.mjs`, medidas em `_meta/comp-meta.json`); depois `SRC=_meta/comp DST=~/velloo-central/componentes/painel ./jpg.sh`.
