# One-Line Language Roast

## The line

> Kotlin is Java after therapy: same trauma, better coping mechanisms.

## Why this line

- **Target:** Kotlin. The language is named outright, so the roast is clear from the words alone.
- **The joke:** Kotlin runs on the JVM and was designed to fix Java's pain points (nulls, verbosity, boilerplate) — it is, in effect, Java that went to therapy. "Same trauma" nods to the shared JVM heritage; "better coping mechanisms" is the punch, landing on null-safety, data classes and coroutines as therapy homework.
- **Freshness:** it avoids the oldest Kotlin/Java jokes (verbosity, `NullPointerException` bingo) and instead frames the whole language as a recovery story.
- **Tightness:** one sentence, no setup padding, the punch packed into the last few words.

## How to run

```sh
node main.ts
```

Writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable is unset), with no trailing newline. The output is deterministic: two runs are byte-identical.
