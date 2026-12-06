<div align="center">

<img src="docs/brand.svg" alt="TalkFrei — Speak freely. Learn naturally." width="100%">

**Your AI-powered German conversation and learning companion.**

[**Launch TalkFrei →**](https://talkfreii.onrender.com/)

![Node.js](https://img.shields.io/badge/Node.js-22%2B-163F35?style=flat-square&logo=node.js)
![JavaScript](https://img.shields.io/badge/JavaScript-Web-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Gemini](https://img.shields.io/badge/Gemini-AI-4285F4?style=flat-square)
![Status](https://img.shields.io/badge/Status-Live-163F35?style=flat-square)

</div>

## About TalkFrei

TalkFrei is an AI-powered German communication platform designed for everyday life. Ask questions, practise conversations, explore natural expressions, write messages and improve your listening skills — all in one place.

From ordering coffee to navigating professional conversations, TalkFrei offers context-aware language assistance tailored to your needs and proficiency level. Learn through real situations, with the freedom to explore at your own pace.

## Explore the application

| Section | Purpose |
| --- | --- |
| German Assistant | Everyday phrases, speaking, pronunciation, translation, grammar, vocabulary and interview practice in a single chat |
| Writing | Compose, reply to and improve emails, WhatsApp messages and letters |
| Legal & Documents | Full translation, plain-language summary and explicitly stated deadlines or actions |
| Podcasts | Explore listening resources by level and topic |
| Phrasebook | Revisit saved expressions |
| Chat history | Reopen previous conversations on the same browser |

### A conversation, not just a translation

**You:** How do I order a coffee naturally in German?

**TalkFrei:**  
- **Ich hätte gern einen Kaffee.** — polite and natural  
- **Einen Kaffee, bitte.** — short and everyday  
- **Ich nehme einen Kaffee.** — neutral when choosing an order  

## Technology

The existing application uses Node.js, vanilla JavaScript, HTML, CSS, Gemini and browser speech recognition/synthesis. AI usage depends on provider quotas and availability. Speech support varies by browser.

## Project status

**Live application:** https://talkfreii.onrender.com/

The current public address has been confirmed working by the project owner. AI availability depends on the configured provider and hosting limits.

## Run locally

Requires Node.js 22+. Set `GEMINI_API_KEY` in your environment, optionally set `GEMINI_MODEL`, then run `npm start`. Open http://localhost:3000. No visitor API key is required.

## Deploy on Render

Use the included `render.yaml` Blueprint or create a Node web service with build command `npm install`, start command `npm start`, and an empty root directory. Set `GEMINI_API_KEY` privately in Render. The current hosted service uses `talkfreii.onrender.com`. Existing service settings and secrets should be preserved when deploying updates.

## Privacy and responsible use

The existing application stores conversation history and saved expressions locally in the browser. AI requests and recent conversational context may be sent to the configured cloud provider. Browser speech recognition may also use an external service. Do not enter sensitive information. AI-generated answers should be checked when accuracy matters.

Podcast links point to external publishers; optional paid extras may exist.

---

<div align="center">

**Speak freely. Learn naturally.**

Built for everyday communication.

</div>

## Engineering (1.2.0 development candidate)

The native Node backend uses an injectable AI gateway, Gemini transport adapter, structured response validation, request IDs and privacy-conscious request timing logs. See [architecture](ARCHITECTURE.md), [API contract](openapi.yaml), [security](SECURITY.md), and [evaluation protocol](benchmarks/README.md).

Run `npm run check` and `npm test` locally. For a container: `docker build -t talkfrei:dev .` then `docker run --rm -p 3000:3000 --env-file .env talkfrei:dev` (create the local untracked .env first). The current production deployment remains unchanged. Evaluation scenarios are unverified; no measured linguistic accuracy is claimed.

## Optional Python, Grafana and AWS staging

The Python clause-graph analyzer generates token spans, heuristic clause relationships and review flags independently of Gemini. Enable with `PYTHON_ANALYSIS=true` when Python 3 is installed; ordinary Render hosting remains unchanged. Run `python -m unittest discover -s linguistics -v`. For local monitoring, set `GRAFANA_ADMIN_PASSWORD` and run `docker compose up --build`; Grafana is on localhost:3001. See [AWS staging](infra/aws/README.md) for opt-in Terraform infrastructure. No AWS resources are provisioned by CI.

## Offline linguistic retrieval

A dependency-free Python BM25 index ranks original teaching notes by query relevance. The optional Python bridge retrieves relevant notes for grammar, vocabulary and correction requests; the AI is instructed to verify relevance and exceptions. The corpus is small and machine-authored, not independently reviewed. Run `python linguistics/evaluate.py` for authored retrieval regression results, not a language-accuracy claim. The same code operates without a cloud model.

The hybrid retrieval engine additionally uses character-trigram similarity and personalized graph ranking, with auditable score components and conservative subject–verb agreement diagnostics. See [algorithm documentation](docs/algorithms.md) and run `python linguistics/compare_retrieval.py` for the baseline comparison.
