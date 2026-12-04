# PaperBridge

**Print a card, mark it with a pen, take one photo. Read on your device. Nothing is guessed.**

A clean, starter-friendly optical skeleton for turning printed paper into a digital interface. One shared engine finds the corner markers, unwarps the page, and reads every bubble on the device. Unclear marks stay unclear until a person confirms them. Built for **Kiroween 2026: Skeleton Crew**.

## Why this exists

My grandmother keeps missing her medication. She has a phone, but keeping track on it is difficult for her. Apps ask for logins, notifications, and taps every morning and evening. She does better with a printed sheet on the fridge and a pen.

Sending a photo of that sheet to a Vision model sometimes guessed a faint mark as “taken.” In medication tracking that is dangerous. PaperBridge keeps the reading 100% deterministic and local so the same photo always gives the same answer.

## Featured Apps Built With PaperBridge

| App | What it does |
|---|---|
| **Elder Care Bridge** | Weekly medication and habit cards. Shows adherence, missed doses, hard days, water goal, doctor-visit summary, and a bilingual caregiver check-in. |
| **Study Bridge** | Quiz sheets and due-review cards, including packs in Telugu and Hindi. |
| **Seance Cipher** | A paper puzzle game and an endless arcade on the same optical engine. |

All three apps use the same optical core. Each one only defines its own card and what the marks mean.

## Get Started

### 1. Try the live demo (no install)

Open [paperbridge-acvw.onrender.com](https://paperbridge-acvw.onrender.com/).

- Click **Run Mixed-Domain Auto-Route Demo** to see three different cards decoded and routed.
- Open Elder Care Bridge, Study Bridge, or Seance Cipher from the launcher.

### 2. Clone and run locally

```bash
git clone https://github.com/meenanoolu/paperbridge.git
cd paperbridge
npm install
npm run dev
```

### 3. Scaffold a new app

```bash
npm run create-app clinic-intake "Clinic Intake"
```

This generates a valid layout, interpreter, UI, and tests in under a minute. The new app already routes and batch-saves.

### 4. Leverage Kiro

- Specs in [`.kiro/specs/paperbridge/`](.kiro/specs/paperbridge/) locked the never-guess rule.
- Steering docs kept the optical core separate.
- Hooks in [`.kiro/hooks/`](.kiro/hooks/) check invariants on save.
- The MCP server in [`mcp/`](mcp/) validates card layouts before printing.
- A Kiro Crew App in [`crew-app/`](crew-app/) drafts bilingual caregiver check-ins.

## Links

| | |
|---|---|
| **Live demo** | [paperbridge-acvw.onrender.com](https://paperbridge-acvw.onrender.com/) |
| **Kiro Crew App** | [meenanoolu/paperbridge-care-monitor](https://github.com/meenanoolu/paperbridge-care-monitor) |
| **Blog post** | [Building PaperBridge](https://dev.to/meena_n/building-paperbridge-an-offline-first-optical-ui-skeleton-for-elder-care-with-kiro-1h76) |
| **Social post** | [PaperBridge on X](https://x.com/MNoolu34434/status/2124436517087248756) |

## Run the tests

```bash
npm test   # 567 tests, including property-based checks and a 50-photo paper matrix
```

## License

MIT
