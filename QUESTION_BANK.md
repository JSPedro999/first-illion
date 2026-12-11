# FIRST-ILLION question bank

The Daily Build selects one board per New York calendar date. Everyone on the same release gets the same seven prompts at midnight Eastern, including during daylight-saving changes. A run keeps its starting board through the recap and the copied scorecard. The game opens the current board automatically from the date on the player’s device.

With the default launch date, Build #001 starts December 11, 2026. The 28 authored boards cover December 11 through January 7, 2027. On January 8, the schedule returns to the first board if no new boards have been added. Build numbers continue to advance each day. Set the public launch date before deploying through the setting in the [deployment guide](README.md#deploy).

## Find and edit a question

| Topic | Questions and answers |
| --- | --- |
| Game history and kickoff | [history.ts](src/data/questionBank/history.ts) |
| Game pieces and historic scoring | [gamePieces.ts](src/data/questionBank/gamePieces.ts) |
| Fields, match play, and ranking points | [fieldPlay.ts](src/data/questionBank/fieldPlay.ts) |
| Hardware, electrical, and mechanisms | [hardware.ts](src/data/questionBank/hardware.ts) |
| Robot programming and controls | [software.ts](src/data/questionBank/software.ts) |
| Teams, robots, and event results | [teams.ts](src/data/questionBank/teams.ts) |
| Drive teams, scouting, awards, and FIRST culture | [culture.ts](src/data/questionBank/culture.ts) |

Each question has a stable ID, a player-facing prompt, links identified in [the source catalog](src/data/questionBank/sources.ts), and answers grouped by score. Use a year range, a published roster, or a named rule or list to define which answers count. Include all entries in that scope and add aliases for the abbreviations, team numbers, and alternate names players use.

An answer can be a string or an array. In an array, the first string is the name shown in the reveal and the remaining strings are accepted spellings. The game already handles case, spaces, punctuation, and accents, and asks the player to confirm a uniquely close spelling. Use each alias for only one answer within a question.

The point tiers are editorial estimates of what players are likely to recall. The 15-point tier is for the recognizable answer many players may pick when trying to avoid the obvious one. Short lists can skip tiers. Every prompt has a 100-point answer, so 700 remains possible on every board.

## Add another date

The [schedule](src/data/questionBank/index.ts) uses one entry from each topic in order. To add another daily build, append one prompt to the end of each topic file. A new day enters the rotation when all seven prompts are present. Keep existing entries in place to preserve their scheduled dates. Run `npm run build`, then deploy the updated build to publish your additions.
