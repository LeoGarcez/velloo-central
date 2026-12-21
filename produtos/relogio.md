# Relógio, esportes e dados

Atualizado em 21/12/2026. Como o app mostra cada número, e o que o replay precisa imitar: [`../replay/APP-X-REPLAY.md`](../replay/APP-X-REPLAY.md).

O Apple Watch é o único aparelho com uso real: cerca de 70 jogos de 6 a 7 pessoas até 16/12. O Beach Tennis é o esporte padrão; o Padel tem regra própria no relógio, já no ar; Tênis e Pickleball usam a regra do Beach Tennis e não mostram ralis.

| Aparelho | Como entra | Estado |
| --- | --- | --- |
| Apple Watch | App do Velloo no relógio | No ar; consertos de 16/12 em teste |
| Wear OS | App do Velloo no relógio | Existe, zero jogos em produção |
| Relógio Garmin | App próprio, código de 6 números | Conta 58 a 66% dos golpes; versão 1.1.0 sem teste |
| Pulseiras Garmin | App Saúde ou Health Connect: tempo, batimento, calorias | Ligação direta espera a Garmin aprovar |
| Pulseira Garmin CIRQA | Celular contaria golpes por Bluetooth | Simulação: 68–75% BT, 91–94% Padel |
| WHOOP | Conecta a conta: tempo, batimento, calorias | Servidor no ar, em teste |
| Pulseira QC | Leitura rápida de movimento | Só versão interna |
| Saúde / Health Connect | Porta para outros relógios | No ar |

| Métrica | Nome no app | Confiança e estado |
| --- | --- | --- |
| Golpes | Quantos golpes o relógio contou | ~89% das bolas no BT; 360 de 362 num vídeo de Padel |
| Tipo de golpe | Saque/Smash, Voleio, Bola baixa (nunca "Rede") | 85% nos três grupos |
| Saque × Smash (BT) | Saque, Smash ou "Saque/Smash" na dúvida | 90% num jogo medido em vídeo |
| Altura do contato ("Contato no ar") | BT: Acima do ombro / Na altura / Abaixo. Padel: Por cima / Na altura / Bola baixa | Se o tipo contradiz a altura, mostra só a altura |
| Ofensividade | % de golpes acima do ombro: Defensiva, Equilibrada, Ofensiva, Ataque | Faixas revisadas pelo José |
| Reset | Segundos para o coração voltar depois de cada ponto; menor é melhor; número principal | Só vai ao post se a pessoa aceitar |
| Ralis (beta) | Quantos ralis, minutos de bola rolando, maior rali, rali médio | −4% a +3% num jogo de 34 min; só com o relógio no braço da raquete |
| Saque do Padel (beta) | "1º saque dentro" | Dupla falta escondida (~25%) |
| Batimento, calorias, intensidade | Do aparelho | Intensidade com batimento máximo padrão |
| Direita × esquerda | Não aparece | 58% |
| Jogo coletivo (beta) | Maior rali, toques, quem segurou, quem definiu | Só em simulação |

## Vídeo e highlights

O operador de uma transmissão de Beach Tennis ou Padel manda um trecho e recebe o vídeo com a marca do Velloo e cada golpe medido: velocidade da bola, altura do contato e tipo. O operador confere e corrige os golpes antes de montar. Num ensaio ao vivo de Padel, o replay ficou pronto 5 a 6 segundos depois do golpe. Vídeo recomprimido muda a velocidade medida; por isso só aparece número que se repete.

## Em aberto

- Nenhum conserto de 16/12 rodou num relógio de verdade.
- Garmin Connect e CIRQA esperam aprovação da Garmin.
- Saque do BT: gravar 3 ou 4 jogos com relógio e vídeo juntos.
- Maior rali ainda pega ralis longos demais.
- Duração do jogo: o app conta as pausas e o relógio não.
