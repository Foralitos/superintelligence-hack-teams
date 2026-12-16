# Medición del juez

Mide qué tan bien decide el juez (`libs/judge.js`) qué casilla cumple un commit o un archivo guardado.

```bash
node tools/judge-eval/run.mjs   # desde la raíz de la landing; lee TYPESAFE_API_KEY de .env.local
```

- `cases.json`: 32 casos con commits reales contra un sprint de 11 tareas, en español e inglés. `expected` son las casillas que un humano aceptaría; vacío significa que lo correcto es callarse.
- Corre tres mezclas de idioma (todo español, todo inglés, tareas en español con evidencia en inglés) contra cada redacción de `PROMPTS`.
- Usa la misma regla que la app (`JevJudge.swift`): suma de probabilidad por tarea de 0.8 o más pregunta, por las casillas con 0.2 o más.
- Una corrida completa son unas 190 llamadas (menos de un centavo de dólar).

## Resultado del 2026-12-16 (`jev-1.14.0`)

| Redacción | Tareas / evidencia | Aciertos | Preguntas falsas | Omitidas | Se calló bien |
|---|---|---|---|---|---|
| español | ES / ES | 22 | 0 | 0 | 10 |
| español | EN / EN | 21 | 2 | 0 | 9 |
| español | ES / EN | 22 | 0 | 0 | 10 |
| inglés | ES / ES | 22 | 0 | 0 | 10 |
| inglés | EN / EN | 22 | 0 | 0 | 10 |
| inglés | ES / EN | 22 | 0 | 0 | 10 |

Se quedó la redacción en inglés (`DEFAULT_PROMPT = "en"`).

Límites: las tareas se redactaron conociendo los commits, la regla de umbrales se ajustó sobre estos mismos casos y fue una sola corrida. Sirve para comparar redacciones, no como número absoluto de aciertos; ese sale del registro `decisions.jsonl` de la app con uso real.
