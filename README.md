# StrideKit — Run Smarter, Split by Split

A free, single-file running companion: pace and split calculator, race predictor,
training zones, weekly plan builder, run log, shoe mileage tracker, heat adjustment,
cadence check, runner's quiz and race-morning checklist.

**Live:** https://abhiramunni.github.io/stridekit/

## Features
- **Pace & splits** — any distance/time, presets 5K to marathon, negative-split bias,
  per-kilometre split board normalised to your exact finish time.
- **Race predictor** — Riegel formula from one recent race to 5K / 10K / half / marathon.
- **Training zones** — five zones from your threshold pace, with how each should feel.
- **Weekly plan** — goal, days and current mileage in; a balanced week out, long run
  near a third of the total, ~10% growth guidance.
- **Run log** — add runs in seconds, weekly bar chart, best pace, copyable summary.
- **Shoe garage** — kilometres per pair against expected life, retire-before-injury nudges.
- **Heat & cadence** — temperature/humidity pace adjustment, drinking estimate,
  30-second cadence check.
- **Quiz, checklist, guides** — six questions, night-before checklist, plain-language guides.
- Cinematic intro (tap to skip, quick on return), 3-step tour, warm editorial design,
  AI-generated sunrise track photography with slow Ken Burns drift.

## Hand-checked examples
- 10K in 50:00 → 5:00/km, 12.0 km/h, about 8:03/mile.
- Riegel from that 10K → 5K 23:59, half marathon 1:50:19, marathon 3:50:01.
- Threshold 5:00/km → easy 5:45–6:15/km, tempo 4:54–5:06/km.
- 4-day, 32 km week → 8 + 6.5 + 6.5 + 11 km long run.
- 32°C at 80% humidity → +30 s/km heat tax; 5:30/km becomes 6:00/km, about 0.68 L/hour.
- Sample daily trainer: 420 of 700 km = 60%, 280 km left.

## Privacy
No signup, no backend, no tracking. Runs, shoes, checklist ticks and quiz best score
are stored only in your browser's localStorage (`stridekit_v1`) and can be erased in-app.

## Tech
One self-contained `index.html` (plus two photos and a favicon). Vanilla JS,
Fraunces + Inter, inline SVG/CSS only. QA: 52/52 headless jsdom assertions,
`node --check` clean, zero uncaught JS errors.

Estimates only — not coaching or medical advice.

## Accessibility
Focus rings, labelled inputs, reduced-motion support and a print stylesheet are built in.


