# Marca do Velloo — guia visual completo

Referência para fazer vídeo, peça ou ajustar outro programa (o replay) para ficar igual ao App e ao Club, **sem
os repositórios**. Tudo aqui foi tirado do código e dos guias em 21/12/2026:

- App do jogador: `~/velloo/src/styles` (`Colors.js`, `skin.js` = pele Vidro, `Fonts.js`, `Surface.js`,
  `GlobalStyles.js`, `Motion.js`, `Selection.js`, `Themes.js`), `src/vidro/*`, `docs/VIDRO.md`.
- Club: `~/vellooclub/src/styles` (mesmos arquivos copiados + `skin.js` = pele "seco").
- Painel web: `~/velloo-dashboard/src/styles/global.css` e `colors.js`, `components/common/Logo*`.
- Kit de vídeo: `~/velloo-pecas/dez07/kit` (`kit.css`, `r4.css`, `r5.css`, `r5.js`, `LEIA.md`) e `BRIEF.md`.
- Regras de peça: `~/velloo-hq/criativo/GUIA.md` e as memórias do Leo.

Quando o código mudar, este guia envelhece: o nome do token (entre crases) diz onde conferir.

## O que tem nesta pasta

| Pasta / arquivo | O que é |
|---|---|
| `cores.json` | Todos os tokens de cor com valor exato: `app.vidro` (o que está no ar), `app.claro`, `app.escuro`, `app.vidroMateriais_GlassJs`, `app.vidroVeus_BackdropJs`, `app.inicio`, níveis, metas, sticker, temas de compartilhar; `club.claro`/`club.escuro`/`club.seco`; `painel.claro` (`:root`) / `painel.escuro` (`.dark`) / `painel.colorsJs`; `kitVideo`; `pecas_GUIA5`. Nomes iguais aos do código. |
| `cores.png` | Folha de amostras das paletas (App Vidro sobre a foto, App claro/escuro, Club, painel, peças). |
| `logos/velloo/` | Logo "arco" (o atual, App e Club), logo "clássico" (painel e kit de vídeo), símbolo da bola, fogo. SVG original (`currentColor`) + variantes de cor + `png/` a 1024 px de largura, fundo transparente. |
| `logos/club/` | Lockup **velloo CLUB** do kit de vídeo (branco, petróleo, escuro, transparente e sobre `#0D5C6D`). |
| `logos/icones-de-app/` | Ícone do App (iOS 1024), Club (iOS 1024), relógio (watchOS 1024), Android xxxhdpi (quadrado e redondo), e os do kit (`kit-club-icon-escuro.png` = versão escura usada em peças do Club). |
| `logos/abertura/` | Logo da janela de arranque (App branco; Club claro `#158DA5` e escuro `#16B0C4`) e o "rostinho" (fim da animação de abertura), branco e creme. |
| `logos/parceiros/` | Marcas de relógio que aparecem no app (Apple, Garmin, Huawei, Samsung, Wear OS, WHOOP, Xiaomi): SVG + PNG 1024 preto e branco. |
| `logos/painel/` | Favicon do painel, imagem de compartilhamento `og-velloo.png`, ícone usado no painel, QR "baixar o Club". |
| `fontes/` | Clash Display (4 pesos) + licença ITF FFL, Creato Display, DM Sans (variável), Serotina.ttf (= família **Serotiva**), Archivo (variável, só vídeo) + OFL. `amostra-tipografia.png` = cada token desenhado. |
| `fundos/vidro-paginas/` | Fundo das telas de dentro do App: 4 esportes × manhã/tarde/noite, nítida (620×1024) e `-blur` (372×614). |
| `fundos/vidro-inicio-de-cima/` | Fundo do Início desde 24/11 ("palco de cima"): 4 esportes × dia/noite, `luz` 603×1311 e `-blur` 402×874. |
| `fundos/vidro-login-palco/` | Fundo do Login (palco de 19/11): 4 esportes, `palco-*` (escura), `-luz`, `-blur`. |
| `fundos/quadras/` | Fotos de quadra dos cards do relógio (`court*.jpg`, 1152×768) e as do painel (`painel-*.jpg`). |
| `fundos/outras/` | `watchGlass.jpg` (praia dos cards do relógio), `background-praia.jpg` (foto de beach tennis de origem), placeholder de quadra do painel. |
| `fundos/folha-*.jpg` | Folhas de contato com o nome de cada foto. |
| `icones/ui/` | Os ícones do design system do app (`*-stroke` = traço, `*-contrast` = traço + preenchimento a 28%). `folha-icones-ui.png`. |
| `icones/emotes/` | Os 19 emotes do app (reações, conquistas). `folha-emotes.png`. |

Não entraram: `01.png`/`02.png` do app (maquetes antigas de story, sem uso no código).

---

## 1. As duas contas: App × Club

O Velloo tem dois produtos com a mesma marca e **paletas diferentes**. A conta decide a paleta inteira da peça.

| | App do jogador (@vellooapp) | Velloo Club (@vellooclub, app do gestor + painel) |
|---|---|---|
| Quem usa | jogador de beach tennis, padel, tênis, pickleball | gestor de arena |
| Pele do app hoje | **Vidro**: escuro fixo, foto da quadra atrás de toda tela, interface em vidro | **Seco**: chão areia `#FAF6F2`, card branco `#FFFFFF` com aresta areia `#E9E2D9`, sem sombra |
| Cor da marca no produto | ciano `#4FD4E3` (no Vidro) / `#16B0C4` (claro) com tinta marinho `#101828` por cima | petróleo `#0D5C6D` (faixa de marca, aba ativa, opção marcada) + ciano `#16B0C4` só como ação/aresta |
| Logo | "arco": palavra **branca** + arco ciano `#4FD4E3` | "arco" com a palavra `#158DA5` (claro) / `#16B0C4` (escuro); em peça, **velloo CLUB** |
| Campo de peça | ciano `#16B0C4` descendo para teal `#0F5C6E`; vídeos de dez/26: P&B + `#4FD4E3` só em número | escuro `#0B2A33` (story `#071C23`); vídeos de dez/26: `#0D5C6D` / `#062830` |
| Fechamento de peça | preto `#000` + logo branco centrado + "@vellooapp" (kit r5) | cortina `#0D5C6D` + lockup velloo CLUB + "link na bio" |
| Nunca | puxar o teal do Club para o App (José, 31/10: "O azul do app tá errado! Puxou o azul do club!") | fundo `#16B0C4` em cena/slide do Club; "No Velloo" numa peça do Club (é "Velloo Club") |

Regra de ouro (memória `feedback_app_vs_club_palette`): **App = cores principais do app; Club = as mais escuras.**
Dentro do celular valem sempre as cores reais da tela (as capturas), não as da peça.

---

## 2. Paleta

Valores completos em `cores.json`; amostras em `cores.png`. Abaixo, as que mais aparecem e para quê.

### 2.1 App do jogador — Vidro (o que o jogador vê hoje)

A pele Vidro fixa o escuro (`forceDark: true`) e troca os materiais. Texto é sempre claro.

| Token | Valor | Uso |
|---|---|---|
| `page` | `transparent` | a página não tem cor: a foto da quadra é o chão (ver §4) |
| `pageSolid` | `#060B16` | chão opaco (máscara de lista, janela do sistema, telas de "chão escuro") |
| `card` | `rgba(14,22,42,0.44)` | película: card e linha de lista (marinho translúcido) |
| `background` | `rgba(7,12,24,0.72)` | preenchimento rebaixado dentro do card; plano de folha feita à mão |
| `sheet` | `rgba(12,18,33,0.98)` | folha de baixo (vidro denso) |
| `popover` | `rgba(16,24,42,0.98)` | popover, cartão do tour, bandeja de reações |
| `input` | `rgba(7,12,24,0.42)` | campo de texto |
| `foreground` / `cardForeground` | `#F9FAFB` | texto principal |
| `mutedForeground` | `#BCC5D3` | texto de apoio (cinza frio sólido, 5,9:1 sobre a película mais clara) |
| `primary` | `#4FD4E3` | ciano da marca: preenchimento do botão principal, anel, número |
| `primaryForeground` / `primaryInk` | `#101828` | tinta sobre o ciano (rótulo do botão principal) |
| `primaryInkMuted` | `rgba(16,24,40,0.72)` | tinta secundária sobre o ciano |
| `accentForeground` | `#D3F8FA` | texto "na cor da marca" (link, selecionado) |
| `tabActive` | `#FFFFFF` | aba ativa da barra |
| `hairline` | `rgba(255,255,255,0.11)` | divisor, aresta de tile |
| `hairlineStrong` / `borderStrong` | `rgba(255,255,255,0.2)` | aresta do card |
| `hairlineTop` | `rgba(255,255,255,0.42)` | aresta de CIMA do card (a luz pega em cima) |
| `fill` / `fillStrong` | `rgba(255,255,255,0.09)` / `0.15` | preenchimento de chip, tile, botão secundário |
| `primaryTint` / `primaryTintStrong` | `rgba(79,212,227,0.18)` / `0.28` | fundo de chip ciano |
| `successTint` / `warningTint` / `destructiveTint` | `rgba(0,201,80,0.22)` / `rgba(254,154,0,0.24)` / `rgba(255,100,103,0.24)` | fundo de chip semântico |
| `primarySelected` + `primarySelectedBorder` | `rgba(79,212,227,0.26)` + `#4FD4E3` | opção escolhida (vidro ciano mais CLARO que os vizinhos) |
| `segThumb` / `segThumbInk` | `#F9FAFB` / `#101828` | polegar do segmentado e chip ligado: placa clara com tinta marinho |
| `chromeFill` / `chromeBorder` | `rgba(16,24,40,0.44)` / `rgba(255,255,255,0.2)` | botão redondo de cabeçalho |
| `scrim` / `scrimStrong` | `rgba(3,7,18,0.62)` / `0.86` | véu atrás de folha/modal |
| `photoScrimFrom` → `photoScrimTo` | `rgba(3,7,18,0)` → `rgba(3,7,18,0.78)` | degradê sobre foto do usuário |
| `chipScrim` | `rgba(3,7,18,0.66)` | placa do chip sobre foto |
| `headerShade` | `rgba(3,7,18,0.3)` | sombra curta embaixo do cabeçalho |
| `stackRing*` | `rgba(255,255,255,0.86)` | anel da pilha de avatares |
| `success` / `success1` | `#00C950` / `#16C461` | vitória, ok |
| `warning` / `destructive` | `#FE9A00` / `#FF6467` | atenção / erro |
| `brandSurface` / `brandDeep` | `#0F5C6E` | faixa/chip cheio de marca com texto branco (7,2:1) |
| `goldenMedal` / `silverMedal` / `bronzeMedal` / `medalText` | `#FFE564` / `#E8E8E8` / `#FFB777` / `#101828` | pódio |
| `tierBronze`…`tierLegendary` | `#D98C4A` `#C3CDD9` `#FFE564` `#4FD4E3` `#C49BFF` | faixas de conquista/liga |

Peças fixas do Início e da barra (código, não token): gaveta `#0F1726` com fio a 10%; barra de abas
`rgba(26,36,56,0.96)` com fio `rgba(255,255,255,0.1)`; rótulo de aba ativo `#FFFFFF`, inativo
`rgba(255,255,255,0.6)`; disco do centro `rgba(255,255,255,0.08)` com aresta `0.2` (ativo: branco com tinta
`#05080F`); ponto "ao vivo" `#FF5A5F`; relógio do botão Registrar `#BFF4FA`; véu do tour `rgba(3,7,15,0.8)`;
rodapé do Login `#08101D`.

Metas (anéis): jogos `#4FD4E3`, tempo `#C8EF5C`, calorias `#FF8A7A`, distância `#6BA1C5` (no claro:
`#16B0C4`, `#8CB82A`, `#F0614E`).

Níveis (anel e lavagem; como TEXTO no claro usa o `inkClaro`, porque o dourado mede 1,4:1 no branco):

| Nível | cor | degradê | texto no claro |
|---|---|---|---|
| Lobby | `#8E8E93` | `#C7C7CC → #8E8E93` | `#636366` |
| Dropper | `#34C759` | `#7EE89E → #34C759` | `#1A7F37` |
| Smasher | `#007AFF` | `#5AC8FA → #007AFF` | `#0062CC` |
| Spinner | `#AF52DE` | `#D4A0F5 → #AF52DE` | `#8E3BBE` |
| Kicker | `#FF9500` | `#FFCC00 → #FF9500` | `#A85F00` |
| Finisher | `#FFD700` | `#FFF0A0 → #FFD700` | `#8A6D00` |

Reações (bolinha com fundo próprio + emote): Curti `#D12A38` sobre `#FFE0E2` (coração) · Jogão `#D9481A` sobre
`#FFE6D9` (fogo) · Risada `#B7791F` sobre `#FFF3C4` · Pneu (só em jogo com set 6-0) `#344054` sobre `#E8EBF0` ·
Gelado `#1C6FB8` sobre `#DCEEFC`.

Sticker / story (paleta "queimada" na foto, `BRAND`): turquesa `#4FD4E3`, turquesa funda `#16B0C4`, creme
`#FAF6F2`, tinta `#0B1220`, linho `#E9D3BF`, linho fundo `#341C16`, card `rgba(11,18,32,0.86)`, fio
`rgba(79,212,227,0.28)`. No sticker, **o número que só o Velloo mede sai em `#4FD4E3`; o resto, branco.**

Temas de compartilhar (`Themes.js`): `dark` fundo `#050B14`, card `#0B1622`, texto `#FFFFFF`/`#4FD4E3`/`#93A2B4`;
`light` fundo `#FBF6F2`, card `#FFFFFF`, texto `#101828`/`#0E8FA5`/`#6A7282`; `blue` fundo `#00B3C7`, card
`#023B45`, texto `#FFFFFF`/`#7CE7F5`/`#BFE9EF`. Todos os campos em `cores.json`.

### 2.2 App — base clara e escura (sem pele)

É a paleta "de antes" do app e a BASE do Club (o Club copia o `Colors.js` 1:1). Linho e ciano:

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `page` | `#F2E7DC` | `#030712` | chão da tela |
| `background` | `#FAF6F2` | `#030712` | plano rebaixado, folha |
| `card` | `#FFFFFF` | `#101828` | card |
| `foreground` | `#1E2939` | `#F9FAFB` | texto |
| `cardForeground` | `#101828` | `#F9FAFB` | texto no card |
| `mutedForeground` | `#6B6259` | `#AA9E92` | apoio (5,97:1 no card, 4,90:1 no chão) |
| `primary` | `#16B0C4` | `#4FD4E3` | ciano da marca (preenchimento) |
| `primaryInk` | `#1E2939` | `#101828` | texto sobre o ciano |
| `accentForeground` | `#187186` | `#D3F8FA` | texto na cor da marca |
| `secondary` | `#4FD4E3` | `#6BA1C5` | |
| `tertiary` / `tertiaryForeground` | `#F4EFE9` / `#341C16` | `#243E56` / `#F3F4F6` | |
| `hairline` / `hairlineStrong` | `rgba(52,28,22,0.12)` / `0.18` | `rgba(255,255,255,0.08)` / `0.14` | arestas: a MESMA tinta `#341C16` com alfa |
| `fill` | `rgba(52,28,22,0.10)` | `rgba(255,255,255,0.08)` | preenchimento aninhado |
| `primarySelected` / `…Border` | `#E4F7FA` / `#7FDDE9` | `#12313A` / `#2C7C8A` | escolhido (opaco) |
| `brandSurface` | `#16B0C4` | `#0F5C6E` | faixa da marca |
| `brandDeep` | `#187186` | `#0F5C6E` | chip cheio com texto branco |
| `homeBand` | `#16B0C4` | `#4FD4E3` | faixa do topo da home antiga |
| `tabActive` | `#187186` | `#4FD4E3` | aba ativa |
| `scrim` | `rgba(52,28,22,0.55)` | idem | véu em tinta de linho |
| `linen200` / `linen400` / `linen950` | `#E9D3BF` / `#CA926D` / `#341C16` | | a família linho da marca |
| `success` / `warning` / `destructive` | `#00C950` / `#E17100` / `#FB2C36` | `#00C950` / `#FE9A00` / `#FF6467` | |

### 2.3 Velloo Club — pele "seco" (claro, padrão)

Os mesmos tokens do painel. Nenhuma tela muda de lugar, só a forma: chão claro, card branco com aresta areia,
raio curto, sem sombra, opção escolhida em placa petróleo.

| Nome no canvas (token no código) | Valor | Uso |
|---|---|---|
| chão (`page`, `background`) | `#FAF6F2` | página |
| card (`card`) | `#FFFFFF` | superfície |
| aresta (`hairline`, `hairlineStrong`, `border`) | `#E9E2D9` | borda do card, divisor (opaca, não alfa) |
| aresta forte (`borderStrong`, `fieldBorder`, `chromeBorder`) | `#D9D0C5` | campo, opção, botão secundário |
| areia (`fill`, `muted`, `tertiary`) | `#F3ECE4` | trilho, tile, desabilitado |
| petróleo (`brandSurface`, `brandDeep`, `tabActive`, `optionOn`) | `#0D5C6D` | escolha marcada, faixa de marca (branco em cima: 7,6:1) |
| marcado (`primarySelected`, `primaryTint`) | `#E3F5F8` | cartão escolhido, com aresta `#16B0C4` |
| ciano (`primary`) | `#16B0C4` | ação principal, aresta do escolhido |
| texto (`cardForeground`, `textStrong`) | `#101828` | |
| texto de apoio (`mutedForeground`) | `#5D6676` | 5,9:1 no card, 5,5:1 no chão |
| link (`accentForeground`) | `#0B7D8F` | link e rótulo do escolhido (5,0:1) |
| ok (`successForegroundInverted`) | `#067647` | |
| `brandLogo` | `#158DA5` (claro) / `#16B0C4` (escuro) | a palavra do logo no Login e no carregamento |
| `warnText` / `noticeWarnBg` / `noticeWarnBorder` | `#93370D` / `#FEF0E6` / `#F5C9A6` | aviso |
| `boardClass` / `boardFixedTint` / `boardEventTint` | `#8A7F72` / `#D8E5E8` / `#EEDECF` | mesa do dia: turma, horário fixo, evento |
| `slotBooked` | `#EFE4D9` | horário ocupado na grade |
| `chartReservations` / `chartInvoices` | `#1398AA` / `#D2773A` | gráficos do financeiro (nunca texto) |

O Club no escuro segue a base escura do §2.2 com `optionOn` `#1A7F92` e `warnText` `#FDBA74`.

### 2.4 Painel web (velloo-dashboard)

Variáveis CSS (`global.css`). Claro (`:root`) e escuro (`.dark`, "quadra à noite", família petróleo):

| Variável | Claro | Escuro | Uso |
|---|---|---|---|
| `--background` | `#FAF6F2` | `#07141C` | página |
| `--card` | `#FFFFFF` | `#0E1E2A` | painel/card |
| `--foreground` | `#1E2939` | `#EEF3F6` | texto |
| `--text-strong` | `#101828` | `#EEF3F6` | título, nome na lista |
| `--muted-foreground` | `#5D6676` | `#8EA3B1` | apoio |
| `--border` / `--border-strong` | `#E9E2D9` / `#D9D0C5` | `#172A37` / `#24404F` | linha de lista / campo |
| `--primary` | `#16B0C4` | `#4FD4E3` | ação |
| `--primary-dark` | `#158DA5` | `#16B0C4` | cor do logo |
| `--primary-foreground` | `#06222C` | `#06222C` | texto sobre o ciano (petróleo, 6,2:1; branco daria 2,6:1) |
| `--primary-text` | `#0B7D8F` | `#5FDCEA` | ciano legível como texto (4,8:1) |
| `--primary-soft` | `#E3F5F8` | `rgba(79,212,227,0.12)` | opção escolhida, avatar |
| `--sand` | `#F3ECE4` | `#13252F` | faixa de informação, segmentado |
| `--brand-text` | `#0D5C6D` | `#5FDCEA` | petróleo como texto de destaque |
| `--nav-bg` / `--island-bg` | `#0D5C6D` / `#0F5A6B` | `#0B2B35` | menu de cima / ilha do menu (topo do computador) |
| `--topbar-create-bg` / `-fg` | `#3FD3E3` / `#0B3B45` | `#4FD4E3` / `#06222C` | botão "+ Criar" |
| `--topbar-brand` / `--topbar-brand-arc` | `#0D5C6D` / `#4FD4E3` | `#EEF3F6` / `#4FD4E3` | logo do topo (palavra / arco) |
| `--status-ok` / `-warn` / `-bad` | `#12A150` / `#E17100` / `#B42318` | `#34C77B` / `#F59E0B` / `#FF6467` | status com ponto |
| `--overlay` | `rgba(6,34,44,0.42)` | `rgba(0,0,0,0.6)` | véu de modal |
| `--page-glow` | dois brilhos radiais: água `rgba(22,176,196,0.10)` no canto superior direito, areia `rgba(202,146,109,0.09)` no inferior esquerdo | só água `rgba(79,212,227,0.08)` | fundo da área de conteúdo |

Mesa do dia (status): confirmado `#16B0C4` sobre `#E3F5F8`; pendente `#E17100` sobre `#FDF1E2` (texto
`#93370D`); devendo `#B42318` sobre `#FDECEA`; pago `#12A150` sobre `#E5F5EB` (texto `#067647`); ao vivo `#0D5C6D`
com texto branco; turma `#8A7F72` sobre `#F3ECE4`; evento `#0D5C6D` sobre `#DCEFF2`; linha de agora `#B42318`.
WhatsApp (marca de terceiro, exata): `#25D366`, hover `#1FAA50`, texto `#128C7E`.

### 2.5 Kit de vídeo

`--preto #000`, `--branco #fff`, `--azul #4FD4E3` (fora das telas do App: só essas três); Club `--club-a
#071C23`, `--club-b #0B2A33`, `--club-fecho #0D5C6D`, `--club-problema #FF5A5F`. Temas, faixas, vinheta, push e
legenda em `cores.json` › `kitVideo`.

### 2.6 As leis de contraste (escritas nos comentários do código)

1. **`primary` é tinta e preenchimento, NUNCA cor de texto sobre superfície clara**: `#16B0C4` no `#FFFFFF` dá
   2,6:1. Rótulo na cor da marca usa `accentForeground` (`#187186` no claro, `#0B7D8F` no Club/painel).
2. **Nunca branco sobre `#16B0C4`** (2,61:1, reprova). Sobre o ciano vai tinta escura: `#1E2939` (5,62:1) ou
   `#101828`; no painel `#06222C` (6,2:1). Sobre `#4FD4E3`, `#101828` dá 11:1.
3. Botão preenchido usa `primaryForeground`/`primaryInk`, nunca `card` (quando desabilita, o fundo vira `card` e
   o rótulo some).
4. **Uma tinta, cinco alfas** (base clara): `#341C16` a 0,10 preenchimento aninhado · 0,12 divisor · 0,18 aresta
   do card · 0,55 véu sobre foto · 0,72 placa de chip sobre foto. Aresta e preenchimento são tinta com alfa, não
   cinza opaco. No Vidro a "tinta" vira luz: branco a 0,09/0,11/0,2/0,42 e véu marinho `rgba(3,7,18,a)`.
5. Véus na tinta do próprio sistema: linho `rgba(52,28,22,…)` no claro, marinho `rgba(3,7,18,…)` no Vidro.
   "Preto puro sobre areia fica cinza e sujo."
6. Faixa de marca no escuro: teal `#0F5C6E` (7,24:1 com tinta clara, 2,66:1 contra a página). O `#0E4C5A` antigo
   era apagado demais.
7. Selecionado é **opaco** (alfa sobre alfa fazia o escolhido parecer afundado) e a aresta muda só de COR, nunca
   de espessura (1 pt sempre). Estado nunca é `opacity`.
8. Prata no claro `#C9CED6` (o `#E8E8E8` sumia no branco, 1,2:1).
9. Texto de apoio do Vidro `#BCC5D3` mede 5,9:1 sobre a película mais clara; o véu `page` foi calculado para a
   legenda passar 4,8:1 sobre a areia do dia (véu 0,58).
10. Placeholder do painel = `--muted-foreground` sem opacidade (4,8:1); com opacidade 0,7 caía para 2,8:1.
11. Gráfico: cores com ≥ 3:1 contra o card nos dois temas, e texto NUNCA nessas cores.

---

## 3. Tipografia

### 3.1 As fontes e para que serve cada uma

| Fonte (arquivo) | Nome de família no código | Onde | Para quê |
|---|---|---|---|
| **Serotiva** (`Serotina.ttf`, variável 300–900, com itálico) | `'Serotiva'` | App e Club (telas) | todo o corpo: texto, botões, rótulos, chips |
| **Creato Display** (`CreatoDisplay.otf`, só **Bold**) | `'Creato Display'` | App, Club, painel | títulos em CAIXA ALTA, nome próprio no título, etiquetas, numeral romano; títulos do painel (h1–h3) |
| **Clash Display** (`ClashDisplay-Regular/Medium/Semibold/Bold.otf`) | `'Clash Display'` | App e Club | TODO número: placar, XP, tempo, contadores (sempre `tabular-nums`) |
| **DM Sans** (`DMSans.ttf`, variável 100–1000) | `'DM Sans'` | painel web (corpo), vídeos do Club | corpo do painel; título e legenda do Club nos vídeos |
| **Archivo** (`Archivo-VF.ttf`, variável, largura 62–125%) | `'Archivo'` | só kit de vídeo | títulos e textos NOSSOS nos vídeos do App |

Notas que evitam erro:
- O arquivo chama `Serotina.ttf`, mas a família interna é **Serotiva**: no CSS, `font-family: "Serotiva"`.
- O Creato só tem a face Bold: o código pede peso 800 e o sistema desenha o Bold. No CSS, registre o arquivo
  com `font-weight: 100 900` (como o kit) para qualquer peso cair nele.
- O Club pediu DM Sans no corpo (canvas de 03/12), mas a escada `Type` do Club usa a família do `Fonts.medium`,
  que é Serotiva: **na tela do Club o corpo também é Serotiva**. DM Sans é do painel e dos vídeos do Club.
- Peso 300 não existe nas faces embarcadas: o token `light` usa 400 (o 300 sintetizado sumia em OLED).

### 3.2 Escada do app (`Fonts.js`, a mesma no Club) — tamanhos em pt (iPhone 402 × 874)

| Papel | Token | Família / peso | Tamanho / entrelinha | Tracking | Caixa |
|---|---|---|---|---|---|
| Título de tela | `title` | Creato 800 | 20 / 25 | 0,6 | ALTA |
| Título com nome (pessoa, arena, torneio) | `titleName` | Creato 800 | 18 / 24 | −0,2 | normal |
| Display curto (share) | `titleSmall` | Creato 800 | 15 / 19 | 0,6 | ALTA |
| Etiqueta/chip de marca | `label` | Creato 800 | 10 / 14 | 0,8 | ALTA |
| Micro-etiqueta espaçada ("TEMPO EM QUADRA") | `labelWide` | Creato 800 | 11 / 15 | 2,4 | ALTA |
| Numeral romano, selo | `micro` | Creato 800 | 10 / 10 | 0,4 | |
| Saudação, título leve | `titleLight` | Serotiva 400 | 22 / 30 | | |
| Título de post | `postTitle` | Serotiva 700 | 22 / 28 | | |
| Botão grande, destaque | `regularBold` | Serotiva 700 | 18 / 26 | | |
| Corpo | `regular` | Serotiva 400 | 16 / 24 | | |
| Corpo médio (botão md) | `regularLightBold` | Serotiva 500 | 16 / 24 | | |
| Linha principal de card | `mediumBold` | Serotiva 700 | 14 / 20 | 0,1 | |
| **Linha secundária de card** | `medium` | Serotiva 400 | 14 / 20 | 0,1 | (nunca `light`) |
| Legenda forte, chip | `lightBold` | Serotiva 600 | 12 / 16 | | |
| Legenda (hora, "+2 outros") | `light` | Serotiva 400 | 12 / 16 | | |
| (abaixo do piso, quase sem uso) | `superLight` | Serotiva 600 | 8 / 12 | | |
| Número compacto (tile, seguidores, pódio) | `scoreSmall` | Clash 700 | 22 / 26 | tabular | |
| Resultado de partida, valor | `score` | Clash 700 | 30 / 33 | tabular | |
| Placar herói do feed | `scoreHero` | Clash 700 | 44 / 50 | tabular | |
| Placar do share | `shareScore` | Clash 700 | 56 / 56 | tabular | |
| ÚNICO numeral herói da tela | `xpNumber` | Clash 700 | 56 / 64 | tabular | |
| Número do share (pequeno) | `shareNumberSmall` | Clash 700 | 72 / 84 | tabular | |
| Numeral que é a tela inteira | `shareNumber` | Clash 700 | 104 / 100 | tabular | |

Leis: no máximo UM par sobrancelha + numeral por tela; `xpNumber` e `shareNumber` nunca duas vezes na mesma tela
nem em grade de tiles. Numeral é tinta (`foreground`); a cor vai para o anel, a medalha ou o estado de vitória.

Botões (`commons/Button`, sempre pílula `Radius.pill`): `lg` 52 de altura, padding 24, `regularBold` (18/700),
ícone 20 · `md` 44, padding 20, `regularLightBold` · `sm` 36, padding 16, `mediumBold`, largura mínima 92 · `xs` 30,
padding 12, Serotiva 700 13/18. Primário: fundo `primary`, rótulo `primaryInk`; desabilitado: fundo `fillStrong`,
rótulo `mutedForeground`; secundário: `fill` + aresta `hairlineStrong`; fantasma: rótulo `accentForeground`.

**Piso de leitura: 12 pt** e alvo de toque de 44 pt. Exceções: inicial de avatar, número dentro de selo vermelho e o
rótulo da barra de abas (11 pt, Serotiva 600, entrelinha 14).

### 3.3 Club (`Type` da pele seco) e painel

Club: título de tela Creato 800 22/26 (−0,2) · título do passo Creato 800 24/28 (−0,2) · título de bloco 700 17/22 ·
título de cartão 600 15/20 · corpo 400 14/19 · corpo forte 600 14/19 · rótulo de campo 600 13/18 · dica 400 12/16 ·
campo digitado 400 15/20 · opção 600 14/17 · botão 700 15/18 · link 600 14/18 · pequeno 400 13/18 · etiqueta 600 12/16 ·
dia do calendário Creato 800 20/22 · total ("R$ 54,00") 700 18/22. (Corpo em Serotiva, ver nota acima.)

Painel: `--font-display` Creato Display 700, tracking −0,02 em (h1, h2, h3, `.display`); `--font-body` DM Sans,
14 px, entrelinha 1,5. Escala: 11 (rótulo caixa alta) · 12 (meta) · 14 (corpo) · 15 · 16 · 18 (seção) · 22 · 26
(título de página) · 32 (herói). Pesos 400/500/600/700. Entrelinhas 1,2 / 1,35 / 1,5. Tracking −0,02 em, −0,01 em,
0,04 em, 0,05 em (caixa alta). Número em tabela: `tabular-nums`.

### 3.4 Vídeo (fora do celular)

| Peça | Fonte | Medidas (quadro 1080 × 1920) |
|---|---|---|
| Título r5 (`.tt`), App | Archivo 800, largura 112% | 98 px, entrelinha 126 px, tracking −0,028 em, branco; tinta em y 300–390; 2–4 palavras, linha ≤ 900 px |
| Título r5, Club (`.tt.club`) | DM Sans 700 | 96 px, tracking −0,045 em |
| Capítulo (`.cap`) | Archivo 800, largura 125% | 132 px, entrelinha 0,95, tracking −0,022 em |
| Definição (`.cap.def`) | Archivo 800 | 64 px, entrelinha 1,1 |
| Passo (`.exp .t`) | Archivo 700, largura 108% | 56 px, entrelinha 1,1, tracking −0,016 em |
| Rótulo da função (`.rot`) | Archivo 600, largura 112% | 38 px, tracking 0,18 em, CAIXA ALTA, branco a 60% |
| Linha de apoio / fecho (`.apoio`, `#fim-l`) | Archivo 500–600 | 46–48 px |
| Legenda do Club (`.leg`) | DM Sans 500 | 56 px, entrelinha 1,18, tracking −0,012 em, minúscula; palavra-chave em pílula de vidro ciano |
| Número herói (`.nh`) | Archivo 800, largura 112% | ~420 px, tracking −0,04 em, branco (ou `#4FD4E3`) |
| Lockup "CLUB" | Creato 800 | 12% da largura do logo, tracking 0,2 em, caixa alta |
| Peças antigas (GUIA §6) | Creato Display 800 | título 84–112 px, entrelinha 1,0, tracking −1 px; eyebrow 22–26 px, caixa alta, tracking 3 px |

Texto lido no vídeo: ≥ 22 px de altura; texto de tela citado pelo título ≥ 28 px; fonte com serifa ou Helvetica no
snapshot = a fonte não carregou.

`fontes/amostra-tipografia.png` mostra cada linha das tabelas acima desenhada na fonte certa.

---

## 4. O Vidro (a pele do app do jogador)

> "A tela inteira é a quadra do esporte da pessoa, na hora do dia do celular, e a interface flutua em vidro por
> cima." Texto sempre claro sobre véu escuro. (docs/VIDRO.md, 11/11/2026)

### 4.1 O chão: a foto da quadra

- **Telas de dentro** (`vidro/Backdrop.js`, variante `page`): a foto **desfocada** (`fundos/vidro-paginas/*-blur.jpg`,
  372 × 614, ~10 KB, já vem desfocada do disco: nenhum desfoque ao vivo) do esporte principal da pessoa, na parte
  do dia do relógio do celular: **manhã 5h–12h, tarde 12h–18h, noite 18h–5h**. Esportes: `bt` (Beach Tennis,
  padrão sem esporte), `padel`, `tenis`, `pickle`. A foto cobre a tela (`cover`), fundo atrás `#060B16`.
- Por cima, o **véu** vertical em `rgba(3,7,18,a)` com paradas em 0 · 20% · 42% · 68% · 100% da altura:

| Variante | Manhã | Tarde | Noite |
|---|---|---|---|
| `page` (toda tela de dentro) | 0,60 · 0,44 · 0,52 · 0,62 · 0,82 | 0,58 · 0,40 · 0,50 · 0,60 · 0,80 | 0,34 · 0,10 · 0,18 · 0,36 · 0,64 |
| `deep` (formulário longo, leitura) | 0,70 · 0,58 · 0,64 · 0,74 · 0,88 | 0,68 · 0,56 · 0,62 · 0,72 · 0,88 | 0,44 · 0,24 · 0,34 · 0,50 · 0,74 |
| `hero` (foto nítida) | 0,40 · 0,08 · 0,06 · 0,58 · 0,86 | igual à manhã | 0,30 · 0,04 · 0,04 · 0,50 · 0,82 |

  Fecha em cima (título e botões), abre no terço de cima para a cor da quadra respirar e fecha onde mora a leitura.
  A noite tem véu mais leve porque a foto já é escura. Tela de um esporte específico (torneio de padel) mostra a
  quadra daquele esporte.
- **Início** (desde 24/11, `vidro/Palco.js`): o "palco de cima" — foto realista da quadra vista de cima
  (`fundos/vidro-inicio-de-cima/cima-<esporte>-dia|noite.jpg`, quadro 402 × 874 a 1,5×), **noite das 18h às 5h**
  (a mesma foto multiplicada pelo azul com a luz na quadra). Por cima, animado: as linhas da quadra acendem até a
  meta da semana (de perto para longe, com a ponta pulsando), a bola cruza a rede com rastro, sombras de nuvem de
  dia e luz respirando de noite. A gaveta subindo apaga a foto até **62% de opacidade sobre o preto** (`DARK = 0.62`)
  e na gaveta aberta entra a versão `-blur`. Sem logo pintado no piso (retocado em 29/11).
  Topo do Início: degradê na cor da gaveta `#0F1726` (0,94 em cima → 0) até 16 pt abaixo da fileira de botões.
- **Login**: fotos `palco-*` (de 19/11): escura + `-luz` (centro aceso numa elipse, feixe de refletor), degradê longo
  para `#08101D` no pé; logo de 128 × 46; as quatro fotos em ciclo.
- **Chão escuro** (Novo jogo, Jogo rolando, conta nova): sem foto; `#060B16` com uma luz no topo
  `radial-gradient(70% N% at 50% 0%, rgba(150,180,230,0.10), transparente)`, N = 12% (Explorar) a 30% da altura.
  Card ali é chapa opaca com fio, sem aresta de luz.

### 4.2 Os três materiais

1. **Película** — card e linha de lista (`Surface.card`): `rgba(14,22,42,0.44)` + aresta 1 pt `rgba(255,255,255,0.2)`
   com a de CIMA `rgba(255,255,255,0.42)`. Não paga desfoque: a foto atrás já é desfocada. **Card não leva sombra.**
2. **Vidro denso** — o que flutua sobre conteúdo que rola (folha, popover, rodapé com ação, cabeçalho grudado):
   `sheet` `rgba(12,18,33,0.98)`, `popover` `rgba(16,24,42,0.98)` ou `<Glass variant="smoke">`.
3. **Vidro claro** — `<Glass variant="clear">`, só sobre foto nítida (Início, barra, botões do topo, pílula do Social,
   botão Registrar).

### 4.3 A receita do `<Glass>` (cinco camadas, de baixo para cima)

1. **Refração**: iOS 26+ = vidro do sistema (UIGlassEffect / "Liquid Glass"); iOS antigo = `BlurView`; Android =
   nada (a película fecha mais).
2. **Película**: degradê de **160°** (início x 0,18 y 0 → fim x 0,82 y 1), paradas 0 · 0,6 · 1.
3. **Brilho**: do canto superior esquerdo (0,0) até (0,62; 0,7), de `rgba(255,255,255,glow)` a transparente.
4. **Aresta**: traço de 1 pt em degradê diagonal (cima-esquerda → baixo-direita), paradas 0 · 0,26 · 0,55 · 0,78 · 1:
   forte em cima, some no meio, volta fraca embaixo ("a borda que se dissolve"). `strong` multiplica por 1,25.
5. **Sombra** (só iOS): `#000`, deslocamento 0 / 14, opacidade 0,22, raio 22.

| Material | Película (3 paradas) | Por baixo (com desfoque / sem) | Desfoque iOS | Aresta (5 paradas, alfa do branco) | Brilho |
|---|---|---|---|---|---|
| `clear` | branco 0,15 · 0,04 · 0,09 | `rgba(8,13,26,0.16)` / `rgba(10,16,30,0.52)` | ultraThinMaterialDark, 22 | 0,62 · 0,16 · 0,02 · 0,05 · 0,26 | 0,16 |
| `smoke` | branco 0,11 · 0,02 · 0,06 | `rgba(14,21,38,0.44)` / `rgba(13,20,36,0.82)` | thinMaterialDark, 28 | 0,50 · 0,14 · 0,03 · 0,05 · 0,20 | 0,10 |
| `frost` (card claro do jogo; tinta escura em cima) | branco 0,74 · 0,56 · 0,62 | `rgba(255,255,255,0.10)` / `rgba(244,246,248,0.86)` (vidro do sistema: 0,52) | light, 26 | 0,98 · 0,60 · 0,32 · 0,40 · 0,78 | 0,50 |

Raio padrão do `<Glass>`: **26**. O vidro do sistema esconde trocando o efeito para 'none' (forma/desfaz em
`Duration.slow` = 320 ms), nunca com opacidade no pai. Botão de vidro (`interactive`) cresce e brilha sob o dedo em
vez de encolher.

### 4.4 Raios, espaços, sombras

| | Sem pele (base) | Vidro (app) | Club (seco) | Painel |
|---|---|---|---|---|
| aninhado (`Radius.nested`) | 10 | **14** | 8 | item 10 (`--radius-item` 0,625 rem) |
| card (`Radius.card`) | 14 | **22** | 12 | painel 16 (`--radius-panel` 1 rem); card 12 |
| folha (`Radius.sheet`) | 20 | **28** | 18 | modal 12 |
| pílula | 999 | 999 | 999 (etiqueta 6) | botões/chips 8 (`--radius-control`, "sem pílulas", 05/12) |

Outros raios do app: `<Glass>` 26; card do tour 24; barra de abas 34; campo do registro 10 ("caixinha", não pílula).

- Ritmo de 4 pt: `Space` xs 4 · sm 8 · md 12 · lg 16 · xl 24 · xxl 32. Card: padding 16, vão interno 12; linha:
  padding 12; tile aninhado: padding 14, fundo `fill`, aresta `hairline`; chip: 10 × 4, pílula, rótulo `lightBold`.
  Vão entre cards 12 (`CARD_GAP`), entre posts 16 (`FEED_GAP`).
- Divisor: `StyleSheet.hairlineWidth` em `hairline`. Anel de avatar só quando significa algo: 2 pt `primary` (eu) ou
  `success` (vencedor).
- Elevação só no que FLUTUA (polegar do segmentado, folha, toast, barra, FAB). No Vidro (escuro): `e2` sem sombra;
  `e3` deslocamento 12, opacidade 0,45, raio 26; `e4` 20 / 0,55 / 36 (cor `#000`). No claro: `e2` 6/0,10/14, `e3`
  12/0,14/26, `e4` 20/0,20/36 em `#341C16`.
- Folha de baixo (`SheetChrome`): topo com raio `sheet`, fundo `sheet`, véu `scrim`, puxador 44 × 5, raio 3, cor
  `hairlineStrong`, margem 10 em cima e 8 embaixo.
- Painel: `.kit-panel` = fundo `--card`, borda 1 px `#E9E2D9`, raio 16, sombra `0 1px 2px rgba(17,24,40,0.03)`,
  padding 24 (16 no celular). Sombras `--shadow-xs…xl`: 0 1 2 / 0,04 até 0 16 40 / 0,16 em `rgba(17,24,40,…)`.

### 4.5 Medidas do Início e da barra (para imitar a tela)

- **Barra de abas**: cápsula flutuante, altura 68, margem lateral 16, raio 34, `rgba(26,36,56,0.96)` + fio 10%;
  distância do fundo = máx(área segura − 12, 14). Abas: Início · Quadras · **Explorar (centro, disco de 52)** ·
  Torneios · Perfil (foto de 24 com anel de 2). Ícone 22; rótulo 11/14 Serotiva 600; ativo branco, inativo 60%.
  Atrás da barra, degradê `rgba(3,7,18,0 → 0,5 → 0,78)`.
- **Topo do Início**: foto com anel de nível + botão Velloo+ à esquerda, logo no centro (86 × 25; 74 × 21,5 em
  tela estreita), lupa e sino de vidro à direita; botões de 44 com 6 entre eles. Saudação Serotiva 30. Pílula do
  Social de vidro, 42 de altura, até 3 rostos de 30, "Social" + "3 novos".
- **Registrar**: pílula de vidro claro 200 × 60 (192 × 56 e 180 × 52 em tela baixa), centro a 60,9% da altura;
  relógio `#BFF4FA` 26 + "Registrar" 18 branco (`regularBold`); película branca a 165°, brilho ciano de baixo, fio
  de 1 a 38% e anel de 10 a 3,5% por fora. Abaixo, "Achar jogo" da mesma largura; acima, etiqueta do relógio.
- **Gaveta**: chapa `#0F1726` com fio a 10%; três paradas (fechada, meia, aberta).
- Tela de referência: iPhone **402 × 874 pt**. No kit de vídeo, captura 1206 × 2622 px → card 760 × 1652, raio 46,
  **1,8905 px por pt**.

### 4.6 Regras do Vidro (resumo de docs/VIDRO.md)

1. A página é a foto; raiz de tela não pinta fundo opaco.
2. Texto claro (`foreground`, `mutedForeground`) sobre a página e a película. Exceção: o card do jogo em vidro CLARO
   (`frost`) leva tinta escura.
3. Nada passa por trás de texto sem película.
4. Uma ação principal por tela (botão primário ciano com tinta marinho).
5. "Azul só pra número e barra" nas telas novas (conta nova, Seguir do Explorar usam placa clara).
6. O que parece botão é botão; peça sobre foto que não responde ao toque não tem cara de pílula.
7. Story/sticker: sombra só com `textShadow` e traço no SVG (sombra de View some na captura); vidro do sistema não
   sai em captura.

---

## 5. Ícones e emotes

- **Ícones de interface** (`icones/ui/`, viewBox 16 × 16, cor por `currentColor`): contorno arredondado
  de ~1 unidade de espessura, pontas e cantos redondos. Dois estados por ícone: `*-stroke` (repouso, só traço) e `*-contrast` (ativo/destaque: o traço +
  o mesmo desenho preenchido a **28% de opacidade**). Ex.: `heart-stroke` / `heart-contrast` (o coração do Curti),
  `home`, `trophy`, `calendar-default`, `pin`, `search-contrast`, `settings-01`, `share-01`, `score`, `playground`
  (a quadra). Folha: `icones/folha-icones-ui.png`.
- Os glifos da **barra de abas** são desenhados em código (`MenuBottom/commons/glyphs.js`): Quadras = retângulo com
  a rede no meio (ativo: as duas metades enchem), mapa dobrado, etc. Ativo: traço engrossa e enche.
- **Emotes** (`icones/emotes/`, 24 × 24, mesma linguagem: contorno + preenchimento a 28%): ball, clown, cold, cool,
  crown, cry, exhale, fire, grimace, happy, medal, melt, muscle, poop, sad, star, sweat, tire, trophy. Usados nas
  reações (fire = Jogão, happy = Risada, tire = Pneu, cold = Gelado; o Curti é o `heart-contrast`) e em conquistas.
  Regra do app: **nunca emoji do sistema** (muda de desenho em cada aparelho e destoa do traço).
- `logos/velloo/fogo.svg` (chama com um círculo vazado, 57 × 63): ícone do relógio/sequência em Configurações,
  PostGame e no consentimento do Garmin.
- `simbolo-bola` (a bola do logo, 16,5 × 16,2): marcador de arena no mapa das Quadras.
- Marcas de relógio (`logos/parceiros/`): exatas, monocromáticas na cor do lugar; WHOOP vem em branco.

---

## 6. Logo

### 6.1 Versões

| Arquivo | Desenho | Onde |
|---|---|---|
| `velloo-arco.svg` (viewBox `133 56 1759 509`, proporção 3,456 : 1) | "velloo" em minúscula, o último "o" é uma **bola** (costuras), e um **arco** fino e raso por baixo da palavra, de baixo do "v/e" até o "o", sempre ciano `#4FD4E3` | **Logo atual** do App e do Club (desde 25/11, "Arco fundo"); topo do Início, Login, carregamento, menu de cima do painel |
| `velloo-classico.svg` (88 × 32) | mesma palavra, arco curvo mais fechado (o "sorriso") | painel (componente `Logo`), cards antigos, kit de vídeo (`K.logo`, assinatura e fecho) |
| `logos/club/velloo-club-*.png` | clássico + "CLUB" em Creato 800 caixa alta, tracking 0,2 em, corpo = 12% da largura do logo, à direita da bola, alinhado à linha de base | fecho das peças do Club (`K.marcaClub`) |
| painel "velloo club" | clássico + "club" em minúscula, 0,72 em, 700, tracking 0,04 em, opacidade 0,85, vão 0,4 rem | painel web |
| `simbolo-bola.svg` | só a bola | mapa, favicon de contexto |
| Ícone do app (`icones-de-app/app-ios-1024.png`) | os dois últimos "o" (o + bola) e o arco em creme `#F7E9D8` sobre degradê diagonal `#00B8CD` (baixo-esquerda) → `#009FB9` → `#0086A6` (cima-direita) | App, Club e relógio usam o MESMO ícone nas lojas |
| `kit-club-icon-escuro.png` | o mesmo desenho em `#0E6C81` → `#0A5263` → `#063845` | ícone do Club **em peças** (GUIA 13/10: "Ambos são azul, a única diferença é o tom") |
| `abertura/rostinho-*.png` | os dois "o" lado a lado como olhos e o arco encolhido como sorriso | fim da animação de abertura |

Cores da palavra (o arco é sempre `#4FD4E3`): **branco `#FFFFFF`** no App (Vidro, Login, Início, cards sobre foto) ·
`#158DA5` no Club claro / `#16B0C4` no Club escuro (`brandLogo`) · `#0D5C6D` no topo do painel claro (`--topbar-brand`),
`#EEF3F6` no escuro · `#101828` sobre papel claro · creme `#FAF6F2` em sticker. O clássico no painel usa
`--primary-dark` (`#158DA5`).

### 6.2 Tamanhos usados no app

Início 86 × 25 (74 × 21,5 em tela estreita) · Login 128 × 46 · carregamento do Club 120 × 43 · Login do Club 132 × 38 ·
cards de compartilhar 60 × 22 · sticker 48 × 18 · cabeçalho do assistente do Club 72 × 21. Painel: 24 / 32 / 48 px
de altura (small/medium/large). Vídeo: 620 px de largura no fecho do App (`R.fechoApp`), 520 no do Club, 640 na
assinatura.

### 6.3 Respiro e centro

- Nenhum dos arquivos tem margem: **o viewBox é a caixa da tinta** (medido: `velloo-arco` ocupa 1759 × 509 inteiros;
  `velloo-classico` 87,85 × 32). Então centralizar a caixa = centralizar a tinta. Centro do arco: (1012,5; 310,5)
  em unidades do desenho; centro do clássico: (43,90; 16,0) na caixa 88 × 32.
- Respiro (não há regra escrita no código; o que os arquivos usam): o painel separa lockup e "club" por 0,4 rem; o
  lockup do kit deixa 5% da largura entre a bola e "CLUB"; nos PNGs `sobre-petroleo` usei 120 px em volta de um logo
  de 710 px (~a altura da palavra). Na dúvida, deixe pelo menos a altura do "l" livre em volta.
- **Como centralizar (regra medida, memória `feedback_center_brand_measure`)**: fechamento de marca = só a marca, no
  centro geométrico do quadro que o Leo assiste (o arquivo mais largo), **nos dois eixos**, sem aparelho ao lado, e
  provado por medida antes de dizer "centralizado":
  `ffmpeg -i x.mp4 -vf "select=eq(n\,N),bbox=min_val=60" -frames:v 1 -f null -` → (x1+x2)/2 e (y1+y2)/2 têm de dar
  540 · 960 (±1) no 1080 × 1920. No kit: `K.logoCentro(w)` posiciona pela tinta (cx 43,9033, cy 16,0 da caixa 88 × 32)
  e `kit/medir.sh` confere. O lockup do Club centra pela largura total (1,4423 × a largura do logo).
- O logo fica **≥ 1 s parado** no fim do vídeo (o "respiro do logo"); a peça NÃO abre com logo.

### 6.4 Animações de marca

- **Abertura do app** (`scenes/Loader/opening.js`, 25/11): o logo da janela de arranque fica parado; de 0,6 s a
  1,75 s os dois "o" rolam para a esquerda e engolem l, l, e, v (cada letra encolhe e some em 0,14 s); voltam rolando
  até o meio (até 2,45 s, curva com leve recuo) e ficam lado a lado como dois olhos, com o arco encolhido como
  sorriso; a bola dá uma piscadinha (fecha 2,6–2,7 s, abre 2,84–2,98 s). Total 0,5 → 3,2 s. É o fechamento pedido
  para peças do App (GUIA, 29/11).
- **Assinatura do kit** (`K.assinatura`, 30 fps): letras saem do desfoque (blur 22 → 0 px, y +34 → 0, escala
  1,12 → 1, 13 quadros `expo.out`, 2 quadros entre letras); 6 quadros depois a bola chega rolando da direita (x +20%
  da largura → 0, rotação 220° → 0, blur 14 → 0, 14 quadros); aos 9 quadros o arco corre da esquerda (recorte à
  direita 82% → 14%, `power3.inOut`, ~13 quadros) até tocar a bola, que cresce a 1,12 em 3 quadros e volta em 12 com
  `back.out(2.4)`; a linha de apoio entra palavra por palavra. No `R.fechoApp` o arco leva 0,6 s, a bola dá um
  soco de 1,12 com 14° e volta com `back.out(2)`, e "@vellooapp" sobe em 0,7 s `expo.out`.
- **Fecho do Club** (`R.fechoClub`): cortina `#0D5C6D` sobe de baixo (0,8 s `power3.inOut`), logo pela assinatura,
  "CLUB" entra da esquerda com desfoque (12 quadros), "link na bio" embaixo.

### 6.5 O que nunca fazer com o logo

- Escrever "velloo" em texto no lugar do desenho (o painel proíbe: "toda marca do painel é este componente").
- Mudar a cor do arco (é sempre `#4FD4E3`) ou pintar a palavra de `#16B0C4` sobre claro.
- Logo fora do centro ou "centralizado no olho"; celular ao lado do logo no fechamento.
- Montar o logo letra a letra como fechamento do App (recusado em 29/11: usar a abertura do app).
- Logo na abertura do vídeo; logo pintado na quadra de fundo ("Vellooo", retirado em 29/11).
- Logo do Club = ícone/logo inventado ou igual ao do App em peça do Club (usar o escuro e o lockup CLUB).
- Logo/selo acima de y 220 no 9:16 (some na grade e no recorte do Reels).

---

## 7. Movimento da interface (`Motion.js`) — para o vídeo imitar o app

**Lei**: o que se move no espaço é **mola**; o que só muda opacidade é timing de 140–220 ms com `Ease.out`. Entrada
usa `Ease.out` em `Duration.base`; saída usa `Ease.in` um degrau mais rápido (`Duration.quick`): o que sai nunca faz
esperar. Nada de animar cor (cross-fade = duas camadas e a opacidade).

| Duração | ms | Uso |
|---|---|---|
| `flash` | 90 | |
| `quick` | 140 | saída, esmaecer |
| `base` | 220 | entrada padrão |
| `slow` | 320 | vidro se formando (`MATERIALIZE_MS`) |
| `reveal` | 420 | revelação |
| `count` | 800 | número contando |

| Curva | cubic-bezier | Uso / equivalente |
|---|---|---|
| `Ease.out` | `(0.22, 1, 0.36, 1)` | entradas (≈ easeOutQuint; no GSAP use `CustomEase` com esses valores ou `power4.out`) |
| `Ease.in` | `(0.55, 0, 1, 0.45)` | saídas (≈ easeInCirc) |
| `Ease.standard` | `(0.2, 0, 0, 1)` | mudança no lugar |

Molas (stiffness / damping / massa 1; ζ = amortecimento relativo; tempo para assentar ≈ 4 / (ζ·√k)):

| Mola | k | c | ζ | Passa do alvo | Assenta em | Uso |
|---|---|---|---|---|---|---|
| `pressIn` | 1000 | 62 | 0,98 | não | ~0,13 s | dedo descendo (resistência) |
| `pressOut` | 600 | 38 | 0,78 | ~3% | ~0,21 s | soltar (volta, não para) |
| `enter` | 420 | 40 | 0,98 | não | ~0,20 s | entrada no espaço |
| `snap` | 500 | 36 | 0,80 | ~2% | ~0,22 s | encaixe (gaveta, troca Início ↔ Social herdando a velocidade do dedo) |
| `reward` | 300 | 14 | 0,40 | ~24% | ~0,57 s | o ÚNICO que estala: só em 7 lugares (soco da reação, PostGame, XpPopup, AchievementToast, marco de sequência, confirmação de reserva, troféu do torneio) |

Toque (`Press`, escala do alvo pelo tamanho, ~3 pt de deslocamento na borda): card 0,985 · linha 0,97 · chip 0,94 ·
ícone 0,9; esmaece para 0,96 (`dim`). Botão de vidro não encolhe nem esmaece (a lâmina cresce e brilha).

Entrada em lista: `Stagger` 40 ms por item, só até o índice 5 (o resto nasce visível); sobe `Motion.rise` 8 pt
(card: `riseCard` 12 pt). "Reduzir movimento" desliga laços e deslizes (chega na hora).

Gestos (para encenar no vídeo): gaveta do Início com três paradas; arrastar de lado troca Início ↔ Social (a direção
só se decide depois de 10 pt; soltar rápido ≥ 500 pt/s vai para onde jogou, devagar troca se passou da metade); o
Social é um post por tela, rolando para cima.

Painel web: `--transition-fast` 120 ms, `-base` 160 ms, `-slow` 240 ms em `cubic-bezier(0.4, 0, 0.2, 1)`; `--ease-out`
`cubic-bezier(0.2, 0.8, 0.2, 1)`; `--ease-spring` `cubic-bezier(0.34, 1.56, 0.64, 1)`; entrada `.rise` 0,55 s (sobe
0,75 rem, 70 ms entre irmãos); `pop-in` 0,94 → 1,03 → 1.

Vídeo (kit, BRIEF rodada 6): a câmera nunca para (deriva `sine.inOut`; passagens `power3.inOut` de 0,8 a 1,4 s);
entrada padrão `expo.out` em 12–15 quadros, saída 8 quadros; uma ação por vez, itens em série a cada 0,5–0,9 s;
cada cena nasce de um objeto da anterior (morph); 30 fps; título fica ≥ 1 s a cada 3 palavras + 0,5 s.

---

## 8. O que já foi recusado (sobre marca e visual)

Do GUIA §15, das regras do Sr. Velloo (08/12) e das memórias. Cada linha: o "não" → o que fazer.

| Recusado | Fazer |
|---|---|
| Fundo `#16B0C4` em cena/slide do Club | Club é escuro (`#0B2A33`/`#071C23`/`#0D5C6D`); `#16B0C4` só acento |
| Carrossel do App em petróleo escuro (14/10: "Vc tá usando só a cor do velloo club!") | App = ciano `#16B0C4` descendo para teal `#0F5C6E`, texto `#1E2939` no ciano, branco só no teal; pílula de vidro branca com texto `#0F5C6E` |
| Faixa do App no teal do Club (31/10) | App usa o ciano do app nos dois temas |
| Tela do App no tema escuro dentro do mockup (08/10, antes do Vidro) | a tela dentro do celular é o app como ele é HOJE (hoje: Vidro); o fundo da arte pode ser escuro com destaque `#4FD4E3` |
| Ícone do Club igual ao do App ou logo inventado (13/10) | App = ícone real; Club = o mesmo desenho no azul escuro (`kit-club-icon-escuro.png`) |
| "No Velloo" numa peça do Club | "Velloo Club", frase e lockup com CLUB |
| Logo fora do centro, celular ao lado no fecho, logo montado letra a letra (29/11) | só a marca, centro medido nos dois eixos; fecho do App = a abertura do app |
| Intro sem nada do Velloo (fixado, 13/10) × logo na abertura (Sr. Velloo, 08/12) | vídeos atuais: abrem no app em ação, sem logo; o logo fecha com 1 s de respiro. Fixado/capa: marca no quadro 0 |
| Billboard em fundo branco com UI preta em traço (09/11: "não pegou nada da id visual") | identidade do App vence o brief: campo ciano `#16B0C4` com linhas de quadra a ~13%, tinta `#1E2939`, logo desde o 1º quadro, componentes reais, fecho teal com logo branco + @vellooapp |
| Telas redesenhadas em DM Sans, pequenas, ícones genéricos (06/10) | captura real do app, na fonte do app (Serotiva + Creato), em pontos de 402 × 874 reduzidos inteiros |
| Legenda em Creato pesada em CAIXA ALTA (13/10, 15/10) | legenda DM Sans 500 ~56 px, minúscula, palavra-chave em pílula de vidro (vídeos de dez/26: sem pílula) |
| Pílulas, selos, cápsulas, contador de canto (Sr. Velloo, 08/12) | nada de pill nos vídeos; texto nosso numa linha só, sempre no mesmo lugar |
| Cor fora do lugar nos vídeos do App (08/12) | App em P&B; `#4FD4E3` só em número ou UMA palavra-detalhe |
| Mockup achatado, em perspectiva/keystone, moldura antiga (08/10, 15/10) | celular sempre de frente, proporção real, moldura de titânio fina com ilha e botões; no máximo −3° no plano |
| Card de story (ShareGame) em peça (14/10: "estão feios, nem use") | mostrar o post do feed / tela de fim de jogo (os stickers de 15/12 são outro modelo) |
| Foto de IA ampliada demais no fundo (29/10) | ≤ 1,15× do original; faixa nítida no meio e a mesma foto desfocada completando |
| Fundo de quadra só no slide 1 (08/10) | o mesmo fundo desfocado atrás do mockup em TODAS as imagens |
| Foto de outro esporte atrás da tela (29/10) | a foto do fundo é do esporte das telas |
| Marca de terceiros na peça (cerveja com rótulo) | nenhuma marca alheia |
| Nome de arena/atleta real | arena e atletas fictícios (Arena Pé na Areia, Bia Ferreira, Lucas Almeida); fotos só as autorizadas |
| CG de arena/pessoas "cara de jogo infantil" | atmosfera com luz, macro de areia, bokeh |
| Gráfico/eletrocardiograma explicando a medida (29/11, 04/12) | o sticker real do app sendo montado; sem eixo nem número fora da tela real |
| Relógio "feião" (bloco preto) | caixa de Apple Watch 39 × 46, aro fino, coroa com ranhuras, pulseira esportiva (`kit/relogio.css`) |
| Do app (Vidro): fundo "cor da hora" no post sem foto, foto padrão grande atrás do post (12/11) | card no meio chamando atenção; sem foto grande genérica atrás |
| Do app: pílula do Social com rostos no topo; "+" da barra sem vidro ("feião", 12/11) | botões do topo em vidro; disco de vidro com a cor como `tintColor` do vidro do sistema |
| Do app: padel/tênis/pickleball "muito escuros" no Início (19/11) | exposição igualada ao beach tennis na faixa da quadra |
| Do app: logo pintado no piso das fotos ("Vellooo") | fotos retocadas, sem logo |
