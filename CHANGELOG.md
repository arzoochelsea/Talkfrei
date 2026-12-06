# Changelog

## 1.6.2

- Use one homepage headline and 36 realistic example placeholders, selected once per new chat without immediate repeats. Remove duplicate subtitle.

## 1.6.1

- Simplify the assistant home to a heading, one short guidance sentence and the existing composer. Remove persistent example buttons.

## 1.6.0

- Expand the vocabulary library to 1,062 distinct entries, preserving all 240 original example sentences.
- New entries provide bilingual glossary meanings; examples appear only where available.
- Retain daily rotation, search, topic filters and pronunciation.

## 1.5.0

- Add 240 original AI-assisted vocabulary entries with estimated A1–C2 levels, English meanings and German examples.
- Add rotating daily practice, search, topic filters, pronunciation and phrasebook saving.
- Add short first-use guidance and editable example prompts to the assistant home.

## 1.4.1

- Replace generic writing action with a reply workflow: optional reply instruction, independent reply language (German by default), editable suggested reply.
- Keep translation and summary unchanged.

## 1.4.0

- Expand the listening directory and add a reading workspace with news, stories, science and documentary links.
- Include ten original downloadable German practice texts with vocabulary and comprehension questions.
- Add level, category and search filters without extra services or accounts.

## 1.3.1 — development candidate

- Merge writing and document translation into one text workspace.
- Remove format, action and tone selectors; retain a single output-language choice and editable message output.
- Preserve full translation, summary and explicit document actions using the existing API.

## 1.3.0 — development candidate

- Consolidate documentation around everyday German communication and the small core application.
- Make experimental graph ranking opt-in; use BM25 with character matching by default when Python analysis is enabled.
- Add regression coverage for experimental ranking selection.
- Clarify the optional nature of monitoring and AWS staging.

## 1.2.0 — development candidate

- Extract the AI provider contract and Gemini adapter.
- Add request validation, per-process quotas, structured logs and metrics.
- Add Python clause diagnostics and local knowledge retrieval.
- Add Docker, local Prometheus/Grafana and an AWS Terraform staging example.
- Add unit, integration and retrieval regression checks.

Neither development candidate has been deployed to the existing Render service.
