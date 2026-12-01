<p align="center"><img src="docs/brand.svg" alt="TalkFrei — Speak freely. Learn naturally." width="100%"></p>

# TalkFrei

![Node.js](https://img.shields.io/badge/Node.js-22%2B-174b39) ![Release](https://img.shields.io/badge/version-0.2.0-174b39) ![Status](https://img.shields.io/badge/status-local%20MVP-lightgrey)

[Quick start](#run-on-windows-or-macoslinux) · [Voice](#voice) · [Architecture](#architecture) · [Verification](#verification)

## Why TalkFrei?

Traditional translation starts with words. TalkFrei starts with what you want to communicate. It brings everyday German translation, appropriate register, professional writing and voice practice into one workspace.

| Workflow | Example |
|---|---|
| Translate | How do I ask for a day off? |
| Write | Draft a polite email to my landlord. |
| Reply | Help me respond to this German message. |
| Practice | Role-play an interview in German. |
| Voice | Speak a request and listen to the answer. |


**Find the right words.** A German communication assistant for everyday life, work and study. English or German input; context-aware translation, writing, replies, corrections, explanations, roleplay and turn-based interpretation.

## Run on Windows or macOS/Linux

Install Node.js 22 or newer. Open a terminal in this folder:

```sh
npm start
```

Open http://localhost:3000. No packages or API key are needed for four clearly labelled demo examples. For arbitrary requests, copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`), insert your OpenAI API key in that file and restart. Obtain a key at https://platform.openai.com/api-keys and configure API billing. ChatGPT subscription does not include API usage. `OPENAI_MODEL` is configurable; verify model access in your account. Never commit `.env`.

## Voice

Use Chrome or Edge where supported, choose English or German microphone language, and click Dictate to edit a transcript before asking. Voice chat submits a completed utterance and reads the first German response aloud. Click Speak next turn for context-aware follow-up. Stop audio or End voice to stop playback. Choose Practice for roleplay or Interpreter for turn-based translation. Browser voice support varies: https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition. Browser speech services may process audio externally. No automatic language detection, simultaneous interpretation, full-duplex realtime or phoneme scoring is claimed. Use text fallback if needed.

## Architecture

Browser UI → Node HTTP API → validated input → OpenAI Responses API structured output → runtime schema checks → response cards. Preferences and saved phrases are local; recent conversation context is held in page memory and sent with each live request. No database or dependencies. This deliberately replaces the proposed Next.js stack with a small dependency-free Node app to make setup and verification straightforward. It is not a Vercel serverless deployment as written. Deploy to a Node-compatible host with HTTPS and set HOST=0.0.0.0 only when appropriately secured.

## Verification

`npm run check` checks server and client syntax; `npm test` executes validation, demo and HTTP smoke tests. Live API, microphone, mobile rendering and linguistic quality require separate testing. The evaluation cases are unscored reference/rubric cases, not published benchmark results. Structured output checks do not prove semantic accuracy. No second-pass linguistic review yet.

## Privacy and security

Server keeps key private, restricts routes, limits request size, concurrency and daily calls, and avoids application-level message/audio logging. API requests use store=false, which is not a guarantee of zero provider retention. Read provider terms and retention policy before using private content. Browser storage can be cleared in the app. No public anonymous launch without authentication or abuse prevention, persistent shared quotas, HTTPS, privacy assessment, and an API project spending plan. Current counters reset on restart and do not provide a monetary budget guarantee. Do not send sensitive medical or official information without assessing provider processing. Verify generated text before use.

## Roadmap

Full-duplex streaming voice, verified multilingual detection, native speaker evaluation, deterministic source-fact preservation checks, searchable phrasebook and share cards, installability testing, deployment and public-launch review. Manifest and basic service worker included, but offline support is not implemented. Brand availability unverified.

## GitHub

The existing repository and deployment retain the original slug `frag-mal` for compatibility. CI uses Node 22. AI-assisted implementation; no fabricated usage, stars or test metrics. Choose an appropriate license before public distribution (not assigned without owner approval).
