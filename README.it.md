# Fabbrica Accessibility

**Sistema di governance WCAG 2.2 per agenti AI di coding.** 55 criteri obbligatori, 7 tool CLI, zero infrastruttura — inseriscilo nel progetto, punta l'agente su `AGENTS.md`, rilascia codice conforme. Costruito da [APEX](https://github.com/APEX-INNOVATIONS-CODE).

> axe-core intercetta il 10% delle violazioni WCAG. Questa spec copre l'altro 90% — la parte che il tuo agente stava ignorando in silenzio.

---

## Perché Esiste

Gli agenti AI generano codice che sembra accessibile ma fallisce gli audit reali. Mettono `aria-label` ovunque, saltano i test da tastiera, inventano attributi ARIA inesistenti, e la chiamano accessibilità. Fabbrica Accessibility li obbliga a fare le cose per bene:

- **55 criteri Level A+AA trattati come errori bloccanti** — le violazioni equivalgono a errori di compilazione, non warning
- **Caricamento skill progressivo** — l'agente legge solo ciò che serve, niente dump da 50k token nel contesto
- **7 tool CLI** per contrasto automatizzato, validazione ARIA, gerarchia heading e scansione axe-core
- **27 anti-pattern codificati** — uso errato ARIA, trappole da tastiera, errori form intercettati prima del rilascio
- **6 workflow strutturati** — dall'intervista discovery all'audit, dal fix all'enhancement, niente improvvisato
- **Copertura mobile + iOS Safari** — VoiceOver, TalkBack, touch target, Dynamic Type, Safe Area
- **Mapping legale incluso** — ADA, Section 508, EAA, EN 301 549 con matrice di valutazione rischio

---

## Copertura

| Metrica | Valore |
|---|---|
| Versione WCAG | 2.2 (W3C Rec, 12 dicembre 2024) |
| Success Criteria | 86 attivi (4.1.1 Parsing rimosso) |
| Livello A + AA (target legale) | 55 criteri |
| Livello AAA (advisory) | 31 criteri |
| Nuovi in 2.2 | 9 criteri (★) |
| axe-core completamente automatizzati | ~9 SC (10%) |
| axe-core parziali | ~8 SC (9%) |
| Test manuale necessario | ~69 SC (80%) |

---

## Quick Start

**Prerequisiti:** Node.js ≥ 18, npm

```bash
# 1. Clona
git clone https://github.com/APEX-INNOVATIONS-CODE/lynx-accessibility.git
cd Fabbrica-accessibility

# 2. Installa i tool CLI
cd tools && npm install && npm run build && cd ..

# 3. Punta il tuo agente all'entry point
# AGENTS.md è auto-detected da GitHub Copilot, Claude Code e Cursor
```

Fatto. L'agente ora carica le skill progressivamente da `AGENTS.md` — nessuna configurazione, nessun overflow del contesto.

Per integrazione come submodule in un progetto esistente:

```bash
git submodule add https://github.com/APEX-INNOVATIONS-CODE/lynx-accessibility.git .a11y
```

---

## Utilizzo

### Verifica contrasto

```bash
cd tools
node dist/bin/a11y-contrast.js "#333333" "#ffffff"
# → Ratio: 12.63:1 — AA ✓ AAA ✓ (testo normale)
```

### Audit HTML statico

```bash
node dist/bin/a11y-html-audit.js ../percorso/al/progetto --summary
# → 12 regole verificate: label mancanti, uso errato ARIA, problemi semantici
```

### Scansione axe-core completa (richiede sito in esecuzione)

```bash
node dist/bin/a11y-scan.js http://localhost:3000
# → Playwright + axe-core: violazioni strutturate con mapping SC
```

### Validazione attributi ARIA

```bash
node dist/bin/a11y-aria-validate.js ../percorso/al/progetto
# → Valida contro la spec WAI-ARIA 1.2 — intercetta attributi inventati dall'AI
```

---

## Architettura

```
AGENTS.md                          ← Entry point SSOT — tutti gli agenti partono qui
├── CLAUDE.md                      ← Copia auto-sincronizzata (Claude Code)
├── .cursorrules                   ← Copia auto-sincronizzata (Cursor)
├── COPILOT-INSTRUCTIONS.md        ← Copia auto-sincronizzata (GitHub Copilot)
│
├── skills/                        ← Principi WCAG, caricati on demand
│   ├── wcag-perceivable/          ← Principio 1: immagini, media, form, colore (4 GL)
│   ├── wcag-operable/             ← Principio 2: tastiera, tempo, focus, touch (5 GL)
│   ├── wcag-understandable/       ← Principio 3: lingua, prevedibilità, errori (3 GL)
│   └── wcag-robust/               ← Principio 4: ARIA, live region (1 GL) — sempre caricato
│
├── anti-patterns/                 ← 27 pattern di errore codificati
│   ├── aria-misuse.md             ← 9 anti-pattern ARIA
│   ├── keyboard-failures.md       ← 9 pattern trappole tastiera
│   └── form-errors.md             ← 9 pattern errori form
│
├── workflows/                     ← Procedure strutturate per l'agente
│   ├── audit-fix-enhance.md       ← Passaggio completo: discover → audit → fix → enhance
│   ├── audit-existing.md          ← Audit solo report
│   ├── build-accessible.md        ← Workflow nuovo componente
│   ├── interview-questions.md     ← Discovery pre-audit
│   ├── remediation-checklist.md   ← Tracking fix post-audit
│   └── self-annealing-sop.md      ← Cattura nuovi anti-pattern
│
├── references/                    ← Documentazione approfondita, caricata quando serve
│   ├── axe-core-mapping.md        ← SC → regole axe-core
│   ├── component-mapping.md       ← Tipo componente → routing skill
│   ├── sc-dependencies.md         ← Cluster co-attivazione SC
│   ├── ios-safari-patterns.md     ← Quirk accessibilità iOS/Safari
│   ├── screen-reader-testing.md   ← Protocollo NVDA/VoiceOver/JAWS/TalkBack
│   ├── legal-compliance.md        ← ADA/508/EAA/EN 301 549
│   └── ...
│
├── tools/                         ← 7 tool CLI TypeScript
│   ├── bin/                       ← Entry point
│   └── src/                       ← Implementazioni + test
│
├── testing/                       ← Componenti HTML di test + scenari di validazione
└── scripts/
    └── sync-agents.js             ← Enforcement SSOT: AGENTS.md → tutte le copie
```

### Flusso di orchestrazione

```
Richiesta → AGENTS.md (albero decisionale di routing)
               ↓
           Workflow selezionato (audit / build / fix)
               ↓
           Skill caricate per tipo componente (Principi 1–4)
               ↓
           Tool CLI eseguiti (20% automatizzato)
               ↓
           Check manuali segnalati (80% rimanente)
               ↓
           Checklist di remediation generata
```

---

## Tool CLI

| Tool | Cosa fa |
|---|---|
| `a11y-prescan` | Scansiona la struttura del codebase — framework, landmark mancanti, lang, skip link |
| `a11y-scan` | Scansione browser Playwright + axe-core con output violazioni strutturato |
| `a11y-contrast` | Calcolatore rapporto contrasto WCAG per qualsiasi coppia di colori |
| `a11y-html-audit` | Linter HTML statico — 12 regole per semantica, label, ARIA |
| `a11y-aria-validate` | Valida attributi contro WAI-ARIA 1.2 — intercetta allucinazioni AI |
| `a11y-heading-check` | Analisi gerarchia heading — livelli saltati, h1 mancante |
| `a11y-report` | Aggrega tutti i risultati in report Markdown prioritizzato |

Tutti i tool: `cd tools && node dist/bin/<tool>.js`

---

## Sviluppo

```bash
# Build dei tool CLI
cd tools && npm install && npm run build

# Esegui test (18 test unitari, vitest)
npm test

# Modalità watch
npm run test:watch

# Sync SSOT (dopo aver modificato AGENTS.md)
cd .. && node scripts/sync-agents.js

# Verifica sync (modalità CI — esce con 1 se non sincronizzato)
node scripts/sync-agents.js --check
```

### Pipeline CI

GitHub Actions su ogni push/PR verso `main`:
- **Build + Test** — Compilazione TypeScript + vitest su Node 18/20/22
- **SSOT Check** — verifica che tutte le copie agente corrispondano ad `AGENTS.md`

---

## Documentazione

| Cosa | Dove |
|---|---|
| Governance e regole universali | `AGENTS.md` |
| File skill (principi WCAG) | `skills/` |
| Libreria anti-pattern | `anti-patterns/` |
| Procedure workflow | `workflows/` |
| Documentazione di riferimento | `references/` |
| Scenari di test e KPI | `testing/validation-scenarios.md` |
| Linee guida contribuzione | `.github/CONTRIBUTING.md` |
| Changelog | `CHANGELOG.md` |
| README in inglese | `README.md` |

### Compatibilità Agenti

| Agente | Entry Point | Auto-detected |
|---|---|---|
| GitHub Copilot | `AGENTS.md` | Sì — via glob `applyTo` |
| Claude Code | `AGENTS.md` | Sì — via array `globs` |
| Cursor | `.cursorrules` | Sì — via stringa `applyTo` |
| OpenAI Codex | Riferimento manuale | No — aggiungere al system prompt |

---

## Fonti

Tutto il contenuto normativo derivato da fonti primarie W3C:

1. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — W3C Recommendation
2. [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) — W3C Working Group Note
3. [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) — W3C Recommendation
4. [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) — W3C Group Note
5. [axe-core rule descriptions](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md) — Deque Systems

---

## Supporto e Maintainer

- **Issue:** [GitHub Issues](https://github.com/APEX-INNOVATIONS-CODE/lynx-accessibility/issues) — usa i template forniti
- **Maintainer:** [APEX](https://github.com/APEX-INNOVATIONS-CODE)
- **Licenza:** [MIT](LICENSE)

---

*Nessuna affermazione normativa senza riferimento alla spec. Nessuna etichetta "accessibile" senza evidenza.*
