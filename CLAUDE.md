# Velloo, central (para o Claude que abrir este repositório)

Você está num repositório de REFERÊNCIA do Velloo, sem o código dos apps. Ele existe para o Leo (fundador) trabalhar longe do Mac onde ficam os projetos: fazer vídeos e peças, ajustar o programa de replay para ficar igual ao app, ou responder o que cada produto faz.

## Antes de responder ou produzir

1. **Sempre atualize primeiro, sem perguntar.** O Claude do Mac atualiza este repositório várias vezes por dia, e quem
   usa este PC (o Leo ou o Sr. Velloo) não vai lembrar de puxar. Ao abrir, um gancho (`.claude/settings.json`) já roda
   `git pull`; a primeira mensagem da sessão diz se deu certo. Se ela disser que FALHOU, ou se não aparecer, rode você
   `git pull --ff-only` antes de qualquer resposta. Se ainda falhar (sem internet, arquivo mexido aqui), diga em uma
   linha que o material pode estar velho e qual é a data no topo de `produtos/quadro.md`. Sessão longa (mais de
   algumas horas) ou pedido sobre algo "de hoje": puxe de novo.
2. Leia o que o pedido toca: `produtos/` para função e estado, `telas/*/CATALOGO.md` para como cada tela é, `componentes/` para as peças que se repetem, `marca/MARCA.md` + `marca/cores.json` para cor, fonte e logo, `video/REGRAS.md` antes de qualquer vídeo, `replay/APP-X-REPLAY.md` antes de mexer no replay.
3. Use as imagens de `telas/` e `componentes/` como a verdade visual. Se um texto diz uma coisa e a imagem outra, vale a imagem, e diga ao Leo.

## Regras

- Responda em português, curto e direto. Quem usa (o Leo ou o Sr. Velloo) não programa.
- Tela do app em peça ou vídeo é a tela real (as capturas daqui), nunca uma imitação desenhada.
- Vídeo: TODO pedido de vídeo começa pela skill `/video` (em `.claude/skills/`, junto com `/video-estilo`,
  `/video-funcao`, `/video-corte` e `/video-som`). Siga `video/REGRAS.md` à risca (regras do Sr. Velloo, o sócio que aprova). Ferramenta paga (HeyGen, ElevenLabs, Higgsfield) só se o Leo pedir para aquela peça.
- Cores e fontes só de `marca/`. App = preto e branco com o azul-claro; Club = verde-petróleo.
- Nomes de golpe, altura e métricas exatamente como em `replay/APP-X-REPLAY.md`.
- O que não está aqui (código, uma tela que falta, um número que mudou) você não sabe: diga que falta e que o Claude do Mac pode acrescentar. Não invente.
- Não faça push para este repositório a partir do outro PC sem o Leo pedir: quem mantém é o Mac. Se o Leo quiser deixar algo registrado, escreva num arquivo novo em `notas-do-pc/` e avise.

## Datas

Tudo aqui tem a data da última atualização no topo de cada arquivo. Versão do app nas lojas e o que está em teste: `produtos/quadro.md`.
