// G1 · RELÓGIO (Reels do App, 30 s). 120 BPM: 1 batida = 0,5 s. Três cenas, cada uma no seu arquivo (compositions/<id>.html + mov/<id>.js).
// Mudou duração ou ordem → node kit/montar.mjs. Mudou o movimento → python3 junta.py (o kit/previa5.sh e o kit/cinema.sh já rodam).
window.PECA = {
  slug: 'g1-relogio', bpm: 120,
  cenas: [
    { id: 'relogio', batidas: 25, nota: '0–12,5 s · relógio no centro, a TELA troca na batida: Iniciar → Jogo ou treino? → Esporte vira as três faixas (BT · padel · tênis) → 3·2·1 → Em jogo (tempo corrido, batimento sobe e volta) → Finalizar → Jogo salvo' },
    { id: 'celular', batidas: 29, nota: '12,5–27 s · v2, planos curtos em corte seco (tempos da referência A × 1,8): celular → os números → 9 s do Reset → a jogadora (P&B) → card do Reset → Compartilhar no story → Seu story (o sticker troca) → Trocar fundo → foto → Abrir no Instagram → sticker de perto → story inteiro' },
    { id: 'fecho', batidas: 6, nota: '27–30 s · o logo do sticker cresce até o centro + @vellooapp, 1 s de respiro' },
  ],
};
