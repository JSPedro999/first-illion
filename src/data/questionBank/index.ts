import { culture } from './culture'
import { fieldPlay } from './fieldPlay'
import { gamePieces } from './gamePieces'
import { hardware } from './hardware'
import { history } from './history'
import { software } from './software'
import { teams } from './teams'

const topics = [history, gamePieces, fieldPlay, hardware, software, teams, culture]
const completeDays = Math.min(...topics.map((topic) => topic.length))

export const dailyBoards = Array.from(
  { length: completeDays },
  (_, index) => topics.map((topic) => topic[index]),
)
