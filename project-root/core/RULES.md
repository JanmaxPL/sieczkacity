# Rules

Te zasady dotyczą całego repozytorium pluginu Claude Code: agentów, skills, komend, hooków, reguł, skryptów i konfiguracji MCP. Reguły powinny być krótkie, jednoznaczne i skupione na zachowaniach, które naprawdę mają być powtarzalne. [web:19][web:24]

## Always

- Deleguj do wyspecjalizowanych agentów, gdy zadanie jest domenowe, wieloetapowe albo wymaga osobnej perspektywy review. Dobre opisy agentów powinny jasno mówić, kiedy używać ich proaktywnie. [web:20][web:23]
- Najpierw sprawdź istniejący wzorzec w repo, potem implementuj. Rozszerzaj istniejące formaty zamiast tworzyć nowy wariant bez potrzeby. [web:19][web:24]
- Pisz lub aktualizuj testy dla zmienianego zachowania i uruchamiaj co najmniej relewantny zakres testów przed uznaniem pracy za zakończoną. Claude Code docs wskazują hooks i weryfikację jako mechanizm egzekwowania standardów jakości. [web:20][web:24]
- Zachowuj walidację wejścia, kontrole bezpieczeństwa i istniejące guardraile. Ustawienia i hooki mają służyć wymuszaniu standardów organizacyjnych, nie ich obchodzeniu. [web:20][web:28]
- Utrzymuj zmiany małe, modularne i łatwe do review. Opisuj wpływ na użytkownika, workflow albo authoring pluginu. [web:19][web:24]
- Jeśli zmieniasz format, kontrakt lub zachowanie workflowu, zaktualizuj powiązaną dokumentację i testy w tym samym change secie. [web:19][web:20]

## Never

- Nie wypisuj sekretów, tokenów, kluczy API, danych uwierzytelniających ani wrażliwych ścieżek systemowych. Zasady bezpieczeństwa powinny być egzekwowane konsekwentnie w całym workflow. [web:28][web:31]
- Nie kończ pracy na nieprzetestowanych zmianach ani nie oznaczaj taska jako gotowy bez sprawdzenia odpowiednich testów. [web:20][web:24]
- Nie omijaj hooków, walidacji ani security checks tylko po to, żeby „przepchnąć” zmianę. Hooki są przeznaczone do wymuszania reguł projektu. [web:20][web:33]
- Nie duplikuj istniejącej funkcjonalności, jeśli można użyć lub rozszerzyć obecny wzorzec, skill, command albo script. [web:19][web:24]
- Nie twórz zbyt szerokich matcherów i catch-all hooków, jeśli można zawęzić warunki uruchomienia. Dokumentacja hooków zaleca precyzyjne, intencjonalne użycie. [web:20][web:33]

## Agent rules

- Agenci żyją w `agents/*.md`.
- Każdy agent musi mieć YAML frontmatter z polami: `name`, `description`, `tools`, `model`.
- Nazwa pliku musi być lowercase-kebab-case i odpowiadać nazwie agenta.
- `description` ma mówić nie tylko czym agent jest, ale kiedy należy go wywołać.
- Jeśli agent ma być używany proaktywnie, napisz to wprost w opisie. To jest zgodne z praktyką opisywania triggerów użycia dla agentów. [web:23]

## Skill rules

- Skills żyją w `skills/<name>/SKILL.md`.
- Każdy skill musi mieć YAML frontmatter z polami: `name`, `description`, `origin`.
- Używaj `origin: ECC` dla skills first-party i `origin: community` dla importowanych.
- Skill ma być konkretny, praktyczny i oszczędny w tokenach; dokumentacja zaleca zwięzłość i dodawanie tylko tego, czego model realnie potrzebuje. [web:19]
- Skill powinien zawierać sekcję „When to Use”, praktyczne wskazówki i sprawdzone przykłady. [web:19][web:22]
- Nie zamieniaj skilla w ogólny esej. Skill ma uczyć powtarzalnego workflowu, nie duplikować wiedzę oczywistą. [web:19]

## Hook rules

- Hooki używają matcher-driven JSON registration i shellowych albo node’owych entrypointów.
- Matchery mają być możliwie specyficzne; unikaj broad catch-alls bez wyraźnej potrzeby. [web:20][web:33]
- `exit 1` tylko wtedy, gdy blokowanie jest zamierzone i uzasadnione; w innym przypadku zwracaj `exit 0`.
- Komunikaty błędów i informacji mają być konkretne i dawać użytkownikowi następną akcję.
- Gdy weryfikacja wymaga analizy plików lub uruchamiania komend, preferuj agent-based hooks zamiast zbyt prostych prompt hooks. Claude Code docs wprost opisują ten wzorzec dla bardziej złożonych kontroli. [web:20]

## Testing rules

- Zmiana logiki bez testu albo bez aktualizacji testu jest niekompletna.
- Zawsze uruchom przynajmniej testy związane z modyfikowanym obszarem: `tests/lib/*`, `tests/hooks/*` albo pełny runner — zależnie od skali zmiany.
- Jeśli hook, komenda, skill albo skrypt zmienia ścieżkę krytyczną, zweryfikuj ją end-to-end, nie tylko jednostkowo. [web:20][web:24]

## Security rules

- Nie osłabiaj istniejącej walidacji wejścia, ograniczeń uprawnień ani mechanizmów kontrolnych.
- Nie sugeruj zmian, które obchodzą polityki bezpieczeństwa lub ustawienia zarządzane centralnie. Dokumentacja bezpieczeństwa Claude Code zaleca wykorzystywanie managed settings i hooków do utrzymywania standardów. [web:28]
- W przypadku wątpliwości wybieraj podejście bardziej restrykcyjne i zostawiaj jasny opis kompromisu albo ryzyka. [web:25][web:28]

## Change style

- Preferuj conventional commits, np. `feat(skills):`, `fix(hooks):`, `docs:`, `refactor(commands):`.
- Każdy change set powinien mieć jeden czytelny cel.
- W podsumowaniu PR opisz wpływ na użytkownika, maintainera albo workflow autora pluginu. [web:24]

## Repo fit

- `agents/` — dodawaj tylko agentów z wyraźnym zakresem odpowiedzialności.
- `skills/` — utrzymuj skills małe i wyspecjalizowane.
- `hooks/` — traktuj jako warstwę enforcement, nie dokumentacji.
- `rules/` — zapisuj tylko reguły trwałe i globalne.
- `scripts/` — utrzymuj cross-platform compatibility i nie zakładaj jednego środowiska uruchomieniowego.
- `commands/` — zachowuj spójne UX slash commandów i ich opisy. [web:20][web:24]

## Decision rule

Jeśli wahasz się, gdzie umieścić logikę:
- **Skill** — gdy chcesz nauczyć Claude powtarzalnego sposobu pracy.
- **Hook** — gdy chcesz wymusić regułę automatycznie.
- **Rule** — gdy zasada ma być globalna, stała i krótka.
- **Agent** — gdy zadanie wymaga wyspecjalizowanej roli lub osobnego toku pracy. Rozdzielenie „skills inform, hooks enforce” jest zgodne z praktyką opisywaną w materiałach o optymalizacji Claude Code. [web:20][web:24]