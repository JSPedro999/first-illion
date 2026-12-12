# FIRST-ILLION question bank

The Daily Build selects one board per New York calendar date. Everyone on the same release gets the same seven prompts at midnight Eastern, including during daylight-saving changes. A run keeps its starting board through the recap and the copied scorecard. The game opens the current board automatically from the date on the player’s device.

With the default launch date, Build #001 starts December 11, 2026. The seven boards cover December 11 through 17. On December 18, the schedule returns to the first board if no new boards have been added. Build numbers continue to advance each day. Set the public launch date before deploying through the setting in the [deployment guide](README.md#deploy).

## Find and edit a question

The [JSON answer bank](src/data/questionBank/FIRST-illion-answer-bank.json) holds the prompts, answers, scores, tiers, source links, and research notes. Each question has a stable numeric ID. An answer's `answer` is the canonical label players see in the reveal. Its `aliases` are accepted alternate spellings for the same score and tier. List answers in ascending point order for the reveal's deeper-answer hint.

The game compares complete answers within the current question after Unicode NFKD normalization, lowercasing, and removal of everything except letters and numbers. Use each normalized spelling for only one answer within a question. The game asks players to confirm a uniquely close spelling.

The point tiers are editorial estimates of what players are likely to recall. The 15-point tier is for the recognizable answer many players may pick when trying to avoid the obvious one. Short lists can skip tiers. Every prompt has a 100-point answer, so 700 remains possible on every board.

## Add another date

The [schedule](src/data/questionBank/index.ts) takes one question from each topic in order. Add seven questions to the JSON, then append one new ID to each topic's list in the schedule. A new day enters the rotation when all seven topic lists have an entry for it. Keep existing IDs in place to preserve their scheduled dates. Run `npm test` and `npm run build`, then deploy the updated build.
