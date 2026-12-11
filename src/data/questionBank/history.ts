import { questionSet } from './defineQuestion'

const q = questionSet('Game history')
const modernGames = ['archive', 'argos', 'encyclopedia'] as const
const oldGames = ['archive', 'early', 'eagles'] as const

const maize = 'Maize Craze'
const ramp = ['Ramp ’N’ Roll', 'Ramp and Roll', 'Ramp Roll', 'Ramp N Roll'] as const
const rack = ['Rack ’N’ Roll', 'Rack and Roll', 'Rack Roll', 'Rack N Roll'] as const
const coop = ['Co-opertition FIRST', 'Coopertition FIRST', 'Coopertition'] as const
const frenzy = ['FIRST Frenzy: Raising the Bar', 'FIRST Frenzy', 'Frenzy', 'Raising the Bar'] as const
const overdrive = ['FIRST Overdrive', 'Overdrive'] as const
const stronghold = ['FIRST Stronghold', 'Stronghold'] as const
const steamworks = ['FIRST Steamworks', 'Steamworks', 'Steam Works'] as const
const powerUp = ['FIRST Power Up', 'Power Up'] as const
const deepSpace = ['Destination: Deep Space', 'Deep Space', 'Destination Deep Space'] as const
const recharge = ['Infinite Recharge', 'Infinite Recharge at Home', 'Infinite Recharge 2021'] as const
const chargedUp = ['Charged Up', 'Charged Up presented by Haas'] as const
const rapidReact = ['Rapid React', 'Rapid React presented by Boeing'] as const
const crescendo = ['Crescendo', 'Crescendo presented by Haas'] as const
const reefscape = ['Reefscape', 'Reefscape presented by Haas'] as const
const rebuilt = ['Rebuilt', 'Rebuilt presented by Haas'] as const

export const history = [
  q('games-2022-26', 'Name an FRC game from 2022 through 2026.', modernGames, {
    10: [rebuilt], 15: [crescendo], 30: [reefscape], 60: [chargedUp], 100: [rapidReact],
  }),
  q('games-1992-96', 'Name an FRC game from 1992 through 1996.', oldGames, {
    10: [maize], 30: ['Tower Power'], 60: [ramp], 85: ['Rug Rage'], 100: ['Hexagon Havoc'],
  }),
  q('games-2016-19', 'Name an FRC game from 2016 through 2019.', modernGames, {
    10: [powerUp], 15: [deepSpace], 60: [steamworks], 100: [stronghold],
  }),
  q('at-home-skills', 'Name one of the five 2021 At Home robot skills challenges.', ['atHome'], {
    10: [['AutoNav Challenge', 'Autonav', 'Auto Navigation']],
    30: [['Galactic Search Challenge', 'Galactic Search']],
    60: [['Power Port Challenge', 'Power Port']],
    85: [['Hyperdrive Challenge', 'Hyperdrive']],
    100: [['Interstellar Accuracy Challenge', 'Interstellar Accuracy']],
  }),
  q('games-2002-06', 'Name an FRC game from 2002 through 2006.', oldGames, {
    10: ['Aim High'], 30: ['Triple Play'], 60: ['Stack Attack'], 85: [frenzy], 100: ['Zone Zeal'],
  }),
  q('games-soccer-balls', 'Name a 1992–2012 FRC game explicitly listed with soccer balls in FIRST’s game summaries.', oldGames, {
    10: ['Breakaway'], 60: ['Tower Power'], 100: ['Zone Zeal'],
  }),
  q('games-2013-17', 'Name an FRC game from 2013 through 2017.', modernGames, {
    10: [steamworks], 15: [stronghold], 30: ['Recycle Rush'], 60: ['Aerial Assist'], 100: ['Ultimate Ascent'],
  }),
  q('games-1997-01', 'Name an FRC game from 1997 through 2001.', oldGames, {
    10: ['Double Trouble'], 30: [coop], 60: ['Diabolical Dynamics'], 85: ['Ladder Logic'], 100: ['Toroid Terror'],
  }),
  q('games-over-the-field', 'What game scored by sending a ball over the Truss in 2014 or the Overpass in 2008? Name either game.', [...oldGames, 'aerial'], {
    10: ['Aerial Assist'], 100: [overdrive],
  }),
  q('games-2007-12', 'Name an FRC game from 2007 through 2012.', oldGames, {
    10: ['Logo Motion'], 15: ['Lunacy'], 30: ['Rebound Rumble'], 60: ['Breakaway'], 85: [overdrive], 100: [rack],
  }),
  q('autonav-paths', 'Name one of the three routes in the 2021 At Home AutoNav Challenge.', ['atHome'], {
    10: [['Slalom Path', 'Slalom']], 60: [['Barrel Racing Path', 'Barrel Racing', 'Barrel Race']], 100: [['Bounce Path', 'Bounce']],
  }),
  q('games-start-with-first', 'Name a 2010–2019 FRC game whose official title starts with “FIRST.”', modernGames, {
    10: [powerUp], 60: [steamworks], 100: [stronghold],
  }),
  q('double-trouble-object', 'In 1999 Double Trouble, what field object could a robot climb onto to triple its alliance’s score?', oldGames, {
    100: [['Puck', 'The puck', 'On the puck']],
  }),
  q('games-2018-21', 'Name a distinct FRC game title from 2018 through 2021.', [...modernGames, 'atHome'], {
    10: [powerUp], 30: [recharge], 100: [deepSpace],
  }),
  q('games-inflatable-tubes', 'Name a 1997–2012 FRC game where robots scored inflatable tubes by hanging them on pegs or poles.', oldGames, {
    10: ['Logo Motion'], 60: [rack], 100: ['Toroid Terror'],
  }),
  q('at-home-programs', 'Name one of the three official FRC At Home Challenges announced for 2021.', ['atHome'], {
    10: [['Infinite Recharge at Home', 'Infinite Recharge', 'Robot Skills Challenge']],
    60: [['Game Design Challenge', 'Game Design']],
    100: [['FIRST Innovation Challenge', 'Innovation Challenge']],
  }),
  q('games-one-word-early', 'Name a 1992–2012 FRC game with a one-word title.', oldGames, {
    30: ['Lunacy'], 100: [['Breakaway', 'Break Away']],
  }),
  q('maize-craze-floor', 'What covered the field floor in the inaugural 1992 FRC game, Maize Craze?', oldGames, {
    100: [['Corn kernels', 'Corn', 'Whole corn', 'Whole corn kernels', 'Maize', 'Kernels']],
  }),
  q('games-one-word-recent', 'Name a 2022–2026 FRC game with a one-word title.', modernGames, {
    10: [rebuilt], 60: [reefscape], 100: [crescendo],
  }),
  q('games-alliteration', 'Name a 1992–1998 FRC game whose two main title words start with the same letter.', oldGames, {
    10: [ramp], 30: ['Rug Rage'], 60: ['Ladder Logic'], 85: ['Hexagon Havoc'], 100: ['Toroid Terror'],
  }),
  q('diabolical-stretcher', 'In 2001 Diabolical Dynamics, what movable object earned 10 points when brought into the End Zone?', oldGames, {
    100: [['Stretcher', 'The stretcher']],
  }),
  q('games-hub-port', 'From 2017 through 2025, which game used a ball goal called the Hub or the Power Port? Name either.', ['argos', 'm2022', 'm2020'], {
    30: [rapidReact], 100: [recharge],
  }),
  q('hexagon-havoc-player', 'In 1996 Hexagon Havoc, what kept human players in their stations while they threw balls?', oldGames, {
    100: [['Seat belts', 'Seat belt', 'Safety belts', 'Seatbelts', 'Seatbelt', 'Belts', 'Seat-belted']],
  }),
  q('triple-play-piece', 'What did FIRST call the tetrahedron-shaped game pieces in 2005 Triple Play?', oldGames, {
    100: [['Tetras', 'Tetra', 'Game tetras', 'Tetrahedra', 'Tetrahedron', 'Tetrahedrons']],
  }),
  q('games-interstellar', 'Name an FRC game from 2019–2022 officially themed around deep space or a Star Wars partnership.', ['archive', 'm2020', 'argos'], {
    30: [deepSpace], 100: [recharge],
  }),
  q('games-colon-title', 'Name a 1992–2019 FRC game whose official title includes a colon.', [...oldGames, 'argos'], {
    10: [deepSpace], 100: [frenzy],
  }),
  q('logo-motion-minibot', 'In 2011 Logo Motion, what small device could a full-size robot deploy to race up a pole?', oldGames, {
    100: [['Minibot', 'Mini robot', 'Minibots']],
  }),
  q('games-2010-14', 'Name an FRC game from 2010 through 2014.', [...oldGames, 'argos', 'ultimate'], {
    10: ['Aerial Assist'], 30: ['Logo Motion'], 60: ['Ultimate Ascent'], 85: ['Rebound Rumble'], 100: ['Breakaway'],
  }),
]
