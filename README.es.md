<p align="center"><img src="assets/demo.gif" alt="ARA 1377 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1377 logo" width="120"></p>

# ARA 1377 — Archivo de Folclore

**Preserva registros y metadatos de folclore — cajón por cajón, solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1377/actions/workflows/ci.yml/badge.svg)

## Qué hace

Puntúa la preparación de preservación por completitud de metadatos, presencia de checksum y edad del registro, detecta títulos duplicados y clasifica en preservado / en riesgo / urgente.

- Cajones de relatos
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1377](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1377 demo
./bin/ara1377 archive exemplo/dados.json
./bin/ara1377 grafico assets/grafico.svg
./bin/ara1377 serve   # http://127.0.0.1:13770
make check
```

## Demo determinista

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

## Entrada de ejemplo

See [`exemplo/dados.json`](exemplo/dados.json) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1377","porta":13770}` |
| GET | `/api/demo` | resumen determinista de la demo |
| POST | `/api/archive` | ejecutar con tu JSON `{"records":[...]}` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1:13770`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Lista local de verificación de preservación a partir de metadatos que aportas. No sustituye a archiveros, laboratorios de conservación ni estrategia de respaldo; guarda copias reales en más de un lugar.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
