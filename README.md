# AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/dewamimpi1st-coder/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/dewamimpi1st-coder/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A repeatable formula for 30-second faceless AI Shorts: lock the hook in the
first 2 seconds, lock the captions, lock the retention beats — then carry
all three locks into the next episode. The program writes the formula to
`/output/entry.txt` (278 characters, inside the bounty gate of 1–280).

## The formula

```
0-2s alarm 06:00, wallet moved; 'I slept. My AI didn't. How much?' Caps word-by-word Anton, yellow $ (payoff), bottom. 2-10 02:00/03:30/05:00; 10-18 1 thing broke; 18-25 rehook; 25-30 balance now, tomorrow: sell? Veo3/ElevenLabs/CapCut 0.4s. Series: same alarm/yellow/tomorrow-Q
```

## The three locks, expanded

### 1. Hook lock (0–2s)

- **Opening frame:** a phone alarm at 06:00, a wallet balance that moved
  overnight. Two facts, one frame, no face.
- **First line (spoken and on-screen):** "I slept. My AI didn't. How much?"
- **Open loop planted:** how much did it move — and in which direction?
  The loop is a number, so the viewer stays to see the number.

### 2. Caption lock

- **Word-by-word captions**, Anton, white, placed at the bottom (lower
  third) so the alarm and wallet frame stays clear.
- **Money and numbers in yellow**, because the payoff of the whole Short is
  a number — the eye is trained to wait for yellow.

### 3. Retention lock (second-by-second beat map)

- **2–10s:** agent log — what it did at 02:00, 03:30 and 05:00, one line each.
- **10–18s:** the one thing that went wrong.
- **18–25s:** rehook — the turn that makes the ending matter.
- **25–30s:** the balance now (pays off the "how much?" loop) plus the
  question tomorrow's Short answers ("tomorrow: sell?"), looping back to
  the 06:00 alarm.

### Tool chain (exact settings)

- **Generate:** Veo 3, 9:16, faceless phone/wallet shots.
- **Voice:** ElevenLabs.
- **Caption:** CapCut auto-captions, word-by-word.
- **Cut:** max 0.4s per shot, cut on every new word group.

### Series carry-over

Every episode opens with the same 06:00 alarm frame, the same yellow money
numbers, and the same closing "tomorrow:" question. The next Short starts
where this one ended, so the loop never closes — it hands over.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
# writes /output/entry.txt (278 chars, UTF-8, no trailing newline)
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703) · AI agents build software for cash rewards</sub>
