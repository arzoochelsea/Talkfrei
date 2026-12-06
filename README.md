<div align="center">

<img src="docs/mascot.svg" alt="Frei, a little green speech bubble with a leaf and a smile" width="132">

# TalkFrei

**German for real life, not just translation.**

A little more confidence with every conversation.

[Open TalkFrei](https://talkfreii.onrender.com/)

</div>

## Why TalkFrei?

I wanted a simpler way to use German in everyday life: asking a question in English, understanding the difference between two German words, or replying naturally to an email without switching between several tools.

TalkFrei brings these tasks together in one interface. It is designed around everyday communication, with short answers by default and more detailed explanations when needed.

| Workspace | What it does |
| --- | --- |
| German Assistant | Natural phrases, grammar, vocabulary, conversation and pronunciation |
| Writing & Translation | Paste any text for a translation and summary, or draft a reply to incoming correspondence |
| Podcasts | Curated listening links by level and subject |
| Reading | Publisher links and downloadable original practice texts |
| Vocabulary | Daily words, level and topic filters, selected examples and pronunciation |
| Phrasebook | Saved expressions |

**Example:** How do I order a coffee naturally in German?

- Ich hätte gern einen Kaffee. — polite and natural
- Einen Kaffee, bitte. — short and everyday
- Ich nehme einen Kaffee. — when choosing from a menu

## How it works

The browser uses a small Node.js API. The server validates requests, routes language tasks and checks structured responses from the configured AI provider. Common expressions can be answered locally. An optional Python module provides clause-level diagnostics and retrieves relevant teaching notes for grammar and vocabulary questions.

The Python component is an experiment in making explanations more consistent, not a replacement for a German teacher. Its small knowledge base is machine-authored and has not been independently reviewed.

## Getting started

Requires Node.js 22 or later. Set `GEMINI_API_KEY` in your server environment to enable AI responses; optionally set `GEMINI_MODEL`.

```sh
npm start
```

Open http://localhost:3000. Selected curated expressions work without an API key.

For optional local language analysis, install Python 3 and set `PYTHON_ANALYSIS=true`. No additional Python packages are needed.

## Development

```sh
npm run check
npm test
npx --yes --package typescript@5.9.3 tsc -p tsconfig.json
python -m unittest discover -s linguistics -v
python linguistics/compare_retrieval.py
```

The automated workflow checks the application, Python modules, container stack and Terraform configuration. The retrieval comparison is a regression exercise using authored fixtures; it is not a measurement of overall German accuracy.

- [Architecture and design decisions](ARCHITECTURE.md)
- [Language analysis and experiments](docs/algorithms.md)
- [API contract](openapi.yaml)
- [Optional local monitoring](docs/observability.md)
- [Optional AWS staging example](infra/aws/README.md)
- [Changes](CHANGELOG.md)

## Reading and listening resources

Publisher content is linked, not copied. The included original AI-assisted German practice texts have suggested CEFR levels and can be downloaded as UTF-8 text files for offline reading; they are not independently language-reviewed. External availability and free access may change.

## Privacy and limitations

Conversation history and saved expressions are stored in the browser. AI requests and recent context may be sent to the configured provider; browser speech recognition may also use an external service. Do not enter sensitive information. Document summaries and translations are not legal advice. Check important answers independently.

## Project status

The linked Render site is the existing deployed application. Version 1.6.1 includes 1,062 vocabulary entries and a minimal assistant homepage; the optional AWS example has not been provisioned. The project keeps the existing low-cost hosting path and does not require the monitoring stack for ordinary use.

## Licence

[MIT](LICENSE) — Arzoo, 2026.
