# CLAUDE.md

Repozytorium zawiera **plugin do Claude Code**: zestaw agentów, skills, komend, hooków, reguł i konfiguracji MCP do produkcyjnych workflowów developerskich. `CLAUDE.md` powinien opisywać najważniejsze komendy, strukturę repo, formaty plików i zasady pracy specyficzne dla tego projektu. [web:7][web:9]

## Cel pracy

Pracuj tak, jakby to było repo infrastruktury workflowów dla Claude Code:
- zachowuj kompatybilność istniejących formatów agentów, skills, komend, hooków i MCP,
- preferuj małe, bezpieczne zmiany,
- nie zmieniaj publicznych konwencji plików bez wyraźnej potrzeby,
- jeśli zmieniasz zachowanie workflowu, zaktualizuj też testy i powiązaną dokumentację. [web:7][web:9]

## Struktura repo

- `agents/` — wyspecjalizowane subagenty do delegacji
- `skills/` — workflowy, standardy i wzorce domenowe
- `commands/` — slash commands, np. `/tdd`, `/plan`, `/e2e`
- `hooks/` — automatyzacje uruchamiane przez zdarzenia i matchery
- `rules/` — globalne zasady projektu
- `mcp-configs/` — konfiguracje integracji MCP
- `scripts/` — narzędzia Node.js do setupu i hooków
- `tests/` — testy dla skryptów, utili i hooków [web:9]

## Jak pracować

Najpierw **poznaj kontekst**, potem planuj, a dopiero później implementuj. Taki tryb pracy jest zalecany przy Claude Code, bo ogranicza skakanie od razu do zmian bez zrozumienia repozytorium. [web:9][web:11]

Przed edycją:
1. Zidentyfikuj, który obszar repo jest objęty zmianą.
2. Otwórz analogiczne pliki i zachowaj ich styl oraz strukturę.
3. Sprawdź, czy zmiana wpływa na testy, dokumentację, hooki lub komendy.
4. Przy większej zmianie najpierw zaproponuj krótki plan. [web:9][web:11]

## Zasady zmian

- Zachowuj istniejące nazewnictwo, układ sekcji i format plików.
- Preferuj rozszerzanie istniejących wzorców zamiast tworzenia nowych wariantów.
- Nie dodawaj “sprytnych” abstrakcji, jeśli repo już ma prostszy idiom.
- Jeśli coś jest konfigurowalne, nie hardcoduj wartości.
- Jeśli zmiana wynika z wcześniej popełnianego błędu, dopisz krótką regułę tutaj zamiast rozbudowywać prompt ad hoc. [web:4][web:8]

## Formaty plików

### Agenci
Pliki Markdown z YAML frontmatter:
- `name`
- `description`
- `tools`
- `model` [web:9]

### Skills
Pliki Markdown z jasnymi sekcjami:
- When to Use
- How It Works
- Examples [web:9]

### Commands
Pliki Markdown z frontmatter opisującym komendę. [web:9]

### Hooks
Pliki JSON z warunkami dopasowania i listą hooków / akcji. [web:9]

## Nazewnictwo

- Używaj nazw lowercase z myślnikami.
- Przykłady: `python-reviewer.md`, `tdd-workflow.md`
- Nowe pliki nazywaj opisowo i spójnie z istniejącym katalogiem. [web:9]

## Testy

Po zmianach uruchamiaj testy adekwatne do zakresu zmian. Claude Code działa lepiej, gdy ma podane konkretne komendy walidacyjne i pętlę feedbacku opartą o testy. [web:4][web:9]

### Pełny zestaw
```bash
node tests/run-all.js
```

### Testy punktowe
```bash
node tests/lib/utils.test.js
node tests/lib/package-manager.test.js
node tests/hooks/hooks.test.js
```

## Reguły jakości

- Po zmianie logiki uruchom odpowiednie testy.
- Nie uznawaj pracy za zakończoną, jeśli testy powiązane z modyfikacją nie przechodzą.
- Gdy zmieniasz zachowanie komendy, hooka, skryptu lub skilla, sprawdź, czy opis w dokumentacji nadal jest prawdziwy. [web:4][web:9]

## Package manager

Projekt wspiera:
- npm
- pnpm
- yarn
- bun

Detekcja może zależeć od `CLAUDE_PACKAGE_MANAGER` albo konfiguracji projektu. Nie zakładaj z góry jednego managera, jeśli kod już obsługuje wiele opcji. [web:9]

## Zależności między plikami

Zwróć szczególną uwagę na te powiązania:
- zmiana w `commands/` może wymagać aktualizacji dokumentacji i testów,
- zmiana w `hooks/` może wymagać aktualizacji matcherów, skryptów i testów,
- zmiana w `skills/` lub `agents/` powinna zachować ustalone formaty i konwencje promptów,
- zmiana w `scripts/` często wpływa na zachowanie cross-platform. [web:9]

## Contributing

Przy dodawaniu nowych elementów trzymaj się `CONTRIBUTING.md` oraz istniejących przykładów w repo. `CLAUDE.md` jest najlepsze do przypominania o lokalnych regułach repozytorium, takich jak konwencje formatów, testy i etykieta zmian. [web:9]

## Specjalne mapowanie skills

Używaj tych skills przy pracy na wskazanych plikach:
- `README.md` → `/readme`
- `.github/workflows/*.yml` → `/ci-workflow`

Jeśli tworzysz lub uruchamiasz subagenta, przekaż mu konwencje z odpowiedniego skilla w promptcie. To pomaga zachować spójność między workflowami i agentami. [web:7][web:9]

## Czego unikać

- Nie opisuj tutaj oczywistości, które wynikają bezpośrednio z kodu.
- Nie duplikuj długich standardów, jeśli można odesłać do konkretnego pliku.
- Nie rozrastaj `CLAUDE.md` bez końca; utrzymuj go jako krótki dokument operacyjny. Zbyt długie instrukcje są mniej skuteczne niż zwięzłe, konkretne zasady. [web:8][web:9]