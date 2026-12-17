<p align="center"><img src="assets/demo.gif" alt="ARA 1377 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1377 logo" width="120"></p>

# ARA 1377 — Arquivo de Folclore

**Preserve registros e metadados de folclore — gaveta por gaveta, só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1377/actions/workflows/ci.yml/badge.svg)

## O que faz

Pontua a prontidão de preservação por completude de metadados, presença de checksum e idade do registro, detecta títulos duplicados e classifica em preservado / em risco / urgente.

- Gavetas de relatos
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 1377](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1377 demo
./bin/ara1377 archive exemplo/dados.json
./bin/ara1377 grafico assets/grafico.svg
./bin/ara1377 serve   # http://127.0.0.1:13770
make check
```

## Demo determinística

```text
ARA 1377 — Folklore Archive (demo, 2026-12-17)
- FOLK-005 Pampas Ghost Light Notes      score 100.0  preserved  text · 2008 · 8/8 fields · checksum
- FOLK-002 Forest Guardian Songs         score  91.3  preserved  audio · 1994 · 7/8 fields · checksum
- FOLK-001 River Serpent Interview       score  85.0  preserved  audio · 1987 · 8/8 fields · checksum · duplicate
- FOLK-004 Drought Procession Photos     score  45.0  urgent     photo · 1962 · 4/8 fields
- FOLK-003 river serpent interview       score  38.8  urgent     audio · 1987 · 5/8 fields · duplicate
- FOLK-006 Unlabelled Reel 12            score   8.8  urgent     film · ? · 1/8 fields
6 records · mean score 61.5 · 3 urgent · 2 in duplicate groups · top FOLK-005 Pampas Ghost Light Notes
```

## Entrada de exemplo

See [`exemplo/dados.json`](exemplo/dados.json) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1377","porta":13770}` |
| GET | `/api/demo` | resumo determinístico da demo |
| POST | `/api/archive` | rodar no seu JSON `{"records":[...]}` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1:13770`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Lista local de verificação de preservação a partir de metadados que você fornece. Não substitui arquivistas, laboratórios de conservação nem estratégia de backup; mantenha cópias reais em mais de um lugar.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
