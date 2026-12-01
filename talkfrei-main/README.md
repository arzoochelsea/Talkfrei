<div align="center">

<a href="https://frag-mal.onrender.com/"><img src="frag-mal/docs/brand.svg" alt="TalkFrei — Speak freely. Learn naturally." width="100%"></a>

**Speak freely. Learn naturally.**

Your AI-powered German conversation, learning and listening companion.

[![Launch TalkFrei](https://img.shields.io/badge/LAUNCH-TALKFREI-163F35?style=for-the-badge)](https://frag-mal.onrender.com/)
[![Source](https://img.shields.io/badge/GET-SOURCE-30363d?style=for-the-badge&logo=github)](https://github.com/arzoochelsea/frag-mal/archive/refs/heads/main.zip)
[![Node](https://img.shields.io/badge/Node.js-22%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Gemini](https://img.shields.io/badge/AI-Gemini-4285f4?style=flat-square)](https://ai.google.dev/)
[![Web](https://img.shields.io/badge/Responsive-Web-174b39?style=flat-square)](https://frag-mal.onrender.com/)

[Explore](#explore) · [Voice](#voice) · [Architecture](#architecture) · [Install](#install) · [Roadmap](#roadmap)

</div>

> [!TIP]
> **Try TalkFrei in your browser.** No visitor sign-in, API key or installation required. [Open the app →](https://frag-mal.onrender.com/)

## Explore

TalkFrei (formerly Frag Mal) brings conversation, voice practice, translation, writing and podcasts into one space.

| | Your learning space |
|---|---|
| 💬 **Everyday German** | Real-life conversations and natural expressions |
| 📚 **Learn German** | CEFR-adjusted vocabulary, grammar and exercises |
| 🎙️ **Speak & Pronounce** | Listen, repeat and compare recognised words |
| ✍️ **Write & Translate** | Messages, email, corrections and natural phrasing |
| 🎧 **Podcast Library** | Filter free listening resources by level and interest; save favourites |
| 🔖 **Phrasebook** | Save useful expressions locally |
| 💼 **Interview Practice** | Optional career and professional roleplay |

### Try it now

Open the [live application](https://frag-mal.onrender.com/) and ask *How do I order a coffee naturally in German?* — no visitor account, installation or API key. Live AI is subject to shared quotas and service availability.

<details>
<summary><b>Example: different ways to order coffee</b></summary>

| German | Register |
|---|---|
| Einen Kaffee, bitte. | Short, natural |
| Ich hätte gern einen Kaffee. | Polite |
| Ich nehme einen Kaffee. | Neutral |
| Ich kriege einen Kaffee, bitte. | Colloquial, context dependent |

</details>

## Podcast Library

Explore 11 curated free listening resources, including Coffee Break German, German Stories, Slow German, Easy German, DW and Quarks. Search by title, filter by suggested CEFR level and topic, and save favourites locally. Listening opens original publisher or public podcast pages; TalkFrei does not rehost third-party audio. Optional paid extras may exist. No additional AI quota is used for browsing the library.

## Voice

**Tap mic → Speak → Confirm ✓ → Receive an answer.**

One composer, one confirmation. No automatic submission or restart. Browser speech recognition may stop early; the captured text can be reviewed and confirmed. Audio playback is browser-dependent. The animation indicates recording state rather than measured loudness.

## Architecture

```mermaid
flowchart LR
 A[Browser UI] --> B[Node HTTP API]
 B --> C[Validate request]
 C --> D[Gemini adapter]
 C --> E[Curated fallback]
 D --> F[Validate response]
 E --> G[Response cards]
 F --> G
 G --> H[Speech synthesis]
 G --> I[Local sessions and phrasebook]
```

**Frontend:** HTML, CSS, JavaScript · **Backend:** Node.js 22 · **AI:** Gemini, optional OpenAI adapter · **Hosting:** Render · **Storage:** browser local storage

## Install

### Use without installation

[Open TalkFrei](https://frag-mal.onrender.com/) in your browser. Where supported, use the browser's Install app or Add to Home Screen option. No separate mobile binary is provided.

### Download source

[Download ZIP](https://github.com/arzoochelsea/frag-mal/archive/refs/heads/main.zip) (requires repository access while private) or clone:

```bash
git clone https://github.com/arzoochelsea/frag-mal.git
cd frag-mal/frag-mal
npm start
```

Node.js 22+ required. Open http://localhost:3000. Configure GEMINI_API_KEY securely in the server environment for live AI; never commit secrets. See [technical documentation](frag-mal/README.md).

```bash
npm run check
npm test
```

## Privacy and reliability

Chats and phrasebook are stored locally. Browser speech services may process audio externally; AI requests and recent context are sent to the configured provider. Avoid sensitive information. The demo has usage limits and is not guaranteed to be available indefinitely. Pronunciation comparison checks recognised words, not phonemes. Desktop/mobile verification remains ongoing.

## Roadmap

- [x] Conversation-first responsive interface
- [x] Context-aware AI and learning categories
- [x] Explicit voice confirmation and local session history
- [ ] Cross-browser speech testing and accessibility review
- [ ] Structured learning pathways
- [ ] Licensing and public release review

---

<div align="center">

Built by [**Arzoo**](https://github.com/arzoochelsea) · AI-assisted development

[Live application](https://frag-mal.onrender.com/) · [Report an issue](https://github.com/arzoochelsea/frag-mal/issues)

</div>
