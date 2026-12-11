import { questionSet, type AnswerBoard } from './defineQuestion'

const q = questionSet('Teams & events')
const team = (number: number, name: string, ...aliases: string[]) =>
  [name, String(number), `Team ${number}`, `FRC ${number}`, `FRC Team ${number}`, ...aliases] as const

function roster(common: ReturnType<typeof team>, solid: ReturnType<typeof team>, rare: ReturnType<typeof team>, deepCut: ReturnType<typeof team>): AnswerBoard {
  return { 10: [common], 30: [solid], 60: [rare], 100: [deepCut] }
}

const poofs = team(254, 'The Cheesy Poofs', 'Cheesy Poofs', 'Poofs')
const madtown = team(1323, 'MadTown Robotics', 'MadTown', 'Mad Town Robotics')
const hightide = team(4414, 'HighTide', 'High Tide Robotics')
const jack = team(2910, 'Jack in the Bot', 'Jack-in-the-Bot', 'JITB')
const greybots = team(973, 'Greybots', 'Graybots')
const orbit = team(1690, 'Orbit', 'Team Orbit')
const ironPanthers = team(5026, 'Iron Panthers', 'The Iron Panthers')
const citrus = team(1678, 'Citrus Circuits', 'Citrus')
const stryke = team(2767, 'Stryke Force', 'Strike Force')

export const teams = [
  q('syosset-2026-regionals', 'Name either regional Syosset SuperSonics 9016 played in during REBUILT.', ['syosset26'], {
    30: [['FIRST Long Island Regional', 'Long Island Regional', 'Long Island', 'NYLI2']],
    100: [['Finger Lakes Regional', 'Finger Lakes', 'NYRO', 'Rochester Regional']],
  }),
  q('einstein-2026-winners', 'Name a team from the alliance that won Einstein in Houston in 2026.', ['einstein26'], roster(
    hightide, madtown, team(4065, 'Nerds of Prey', 'Nerds'), team(1538, 'The Holy Cows', 'Holy Cows'),
  )),
  q('team254-2022-26-robots', 'Name a Cheesy Poofs competition robot from 2022 through 2026.', ['poofsRobots'], {
    10: ['Overload'], 15: ['Vortex'], 30: ['Undertow'], 60: ['Breakdown'], 100: ['Sideways'],
  }),
  q('team1678-2021-25-robots', 'Name an individual Citrus Circuits robot from the 2021–2025 seasons.', ['citrusRobots', 'citrus21', 'citrus21Thread'], {
    10: [['SubLime', 'Sub Lime']], 30: ['Nik'], 60: ['Tangerine Tumbler', 'Margie'],
    85: [['Clemen-teeny', 'Teeny', 'Clemen tank bot']],
    100: [['Clemen-tiny', 'Tiny', 'Clemen swerve bot']],
  }),
  q('detroit-2019-winners', 'Name a team on the alliance that won the 2019 Detroit FIRST Championship.', ['detroit19'], roster(
    team(217, 'ThunderChickens', 'Thunder Chickens'), team(4481, 'Team Rembrandts', 'Rembrandts'),
    team(3707, 'Brighton TechnoDogs', 'TechnoDogs'), team(1218, 'SCH Vulcan Robotics', 'Vulcan Robotics', 'Vulcan'),
  )),
  q('championship-2026-divisions', 'Name one of the eight FRC divisions at the 2026 FIRST Championship.', ['divisions26', 'einstein26'], {
    10: ['Daly'], 15: ['Newton'], 30: ['Galileo', 'Hopper'],
    60: ['Curie', 'Archimedes'], 85: ['Johnson'], 100: ['Milstein'],
  }),
  q('team254-2017-21-robots', 'Name a Cheesy Poofs competition robot from 2017 through 2021.', ['poofsRobots'], {
    10: ['Lockdown'], 30: ['Dreadnought'], 60: ['Backlash'], 100: ['Misfire'],
  }),
  q('einstein-2024-winners', 'Name one team on the 2024 Houston Einstein-winning alliance.', ['einstein24'], roster(
    orbit, team(4522, 'Team SCREAM', 'SCREAM'), team(321, 'RoboLancers', 'Robo Lancers'), team(9432, 'Team 8-Bit', '8-bit', 'Eight Bit'),
  )),
  q('curie-2026-winners', 'Name a team on the 2026 Championship Curie Division winning alliance.', ['curie26'], roster(
    poofs, team(6800, 'Valor', 'Valor Robotics'), team(8613, 'Barker Greybacks', 'Greybacks', 'Graybacks'), team(1714, 'MORE Robotics', 'MORE'),
  )),
  q('team1678-2016-20-robots', 'Name a Citrus Circuits competition robot from 2016 through 2020.', ['citrusRobots'], {
    10: [['Emperor Pulp-atine', 'Pulp-atine', 'Emperor Pulpatine']],
    15: [['Buzz Lime-year', 'Buzz Limeyear']],
    30: ['Lemon Zest'], 60: ['Adrian'], 100: ['Pomelo Pummeler'],
  }),
  q('syosset-2025-division', 'Which FIRST Championship division did Syosset SuperSonics 9016 play in during REEFSCAPE?', ['syosset25'], {
    100: [['Galileo', 'Galileo Division']],
  }),
  q('einstein-2023-winners', 'Name one team on the alliance that won the 2023 Houston Einstein field.', ['einstein23'], roster(
    madtown, hightide, team(4096, 'Ctrl-Z', 'Control Z'), team(2609, 'BeaverworX', 'Beaver Works', 'Beaverworx Robotics'),
  )),
  q('team254-2012-16-robots', 'Name a Cheesy Poofs competition robot from 2012 through 2016.', ['poofsRobots'], {
    10: ['Overkill'], 15: ['Dropshot'], 30: ['Deadlift'], 60: ['Barrage'], 100: ['Skyfire'],
  }),
  q('championship-2013-divisions', 'Name one of the four FRC divisions at the 2013 FIRST Championship.', ['m2013', 'delphiFormat'], {
    10: ['Newton'], 30: ['Galileo'], 60: ['Curie'], 100: ['Archimedes'],
  }),
  q('einstein-2025-winners', 'Name one team on the alliance that won Einstein in Houston in 2025.', ['einstein25'], roster(
    madtown, jack, ironPanthers, team(4272, 'Maverick Robotics', 'Maverick', 'Mavericks'),
  )),
  q('team1678-2009-12-robots', 'Name a Citrus Circuits competition robot from 2009 through 2012.', ['citrusRobots'], {
    10: ['Optimus Lime'], 30: ['Orange Crush'], 60: [['The Juicer', 'Juicer']],
    100: [['Lemon Squeeze', 'Lemon Squeeze Juice Master 1678', 'Juice Master', 'Juice Master 1678']],
  }),
  q('hopper-2024-winners', 'Name a team on the 2024 Championship Hopper Division winning alliance.', ['hopper24'], roster(
    team(6328, 'Mechanical Advantage', 'Team Mechanical Advantage', 'MA'), team(4481, 'Team Rembrandts', 'Rembrandts'),
    team(9072, 'TigerBots', 'Tiger Bots'), team(2370, 'IBOTS', 'I Bots'),
  )),
  q('einstein-2022-winners', 'Name a team from the alliance that won the 2022 Houston FIRST Championship.', ['einstein22'], roster(
    poofs, team(1619, 'Up-A-Creek Robotics', 'Up A Creek', 'UACR'), team(6672, 'Fusion Corps', 'Fusion'), team(3175, 'Knight Vision', 'KnightVision'),
  )),
  q('houston-2018-winners', 'Name a team on the 2018 Houston Championship winning alliance for FIRST Power Up.', ['einstein18'], roster(
    poofs, team(148, 'Robowranglers', 'Robo Wranglers'), team(2976, 'Spartabots', 'Sparta Bots'), team(3075, 'Ha-Dream Team', 'Ha Dream', 'Dream Team'),
  )),
  q('team254-2007-11-robots', 'Name a Cheesy Poofs competition robot from 2007 through 2011.', ['poofsRobots'], {
    10: ['Slipstream'], 30: ['Onslaught'], 60: ['Devastator'], 85: ['Raptor'], 100: ['Barricade'],
  }),
  q('houston-2019-winners', 'Name a team on the 2019 Houston Championship winning alliance for DEEP SPACE.', ['einstein19'], roster(
    madtown, greybots, ironPanthers, team(4201, 'The Vitruvian Bots', 'Vitruvian Bots', 'Vitruvian'),
  )),
  q('archimedes-2026-winners', 'Name a team on the 2026 Championship Archimedes Division winning alliance.', ['archimedes26'], roster(
    team(5940, 'BREAD', 'Bread Robotics'), team(9470, 'Ctrl-Alt-Defeat', 'Control Alt Defeat'),
    team(7407, 'Wired Boars', 'Wired Boar'), team(3006, 'Red Rock Robotics', 'Red Rock'),
  )),
  q('detroit-2018-winners', 'Name a team on the 2018 Detroit Championship winning alliance for FIRST Power Up.', ['detroit18'], roster(
    team(27, 'Team RUSH', 'Rush'), stryke, team(2708, 'Lake Effect Robotics', 'Lake Effect'), team(4027, 'Centre County 4-H Robotics', 'Centre County', 'Center County', 'Centre County Robotics'),
  )),
  q('team1678-2013-15-robots', 'Name a Citrus Circuits competition robot from 2013 through 2015.', ['citrusRobots'], {
    10: ['Lemon Drop'], 60: ['Beca'], 100: [['The E-Lime-o-Nator', 'E-Lime-o-Nator', 'Elimeonator', 'Elimeonator Robot', 'Eliminator']],
  }),
  q('team254-1999-06-robots', 'Name a Cheesy Poofs competition robot from 1999 through 2006.', ['poofsRobots'], {
    10: ['Cartman'], 15: ['Mario'], 30: ['Black Knight'], 60: ['Rocky', 'Bionic Poof'],
    85: ['Kara', ['Ecko', 'Echo']], 100: [['Holmz', 'Holmes']],
  }),
  q('milstein-2026-winners', 'Name a team on the 2026 Championship Milstein Division winning alliance.', ['milstein26'], roster(
    citrus, team(2481, 'Roboteers', 'Team Roboteers'), team(4915, 'Spartronics', 'Bainbridge Spartronics'), team(4905, 'Andromeda One', 'Andromeda 1', 'Andromeda'),
  )),
  q('st-louis-2017-winners', 'Name a team on the alliance that won the 2017 St. Louis FIRST Championship.', ['stLouis17'], roster(
    poofs, stryke, team(862, 'Lightning Robotics', 'Lightning'), team(1676, 'The Pascack PI-oneers', 'Pascack Pioneers', 'Pi-oneers'),
  )),
  q('houston-2017-winners', 'Name a team on the alliance that won the 2017 Houston FIRST Championship.', ['einstein17'], roster(
    greybots, team(1011, 'CRUSH', 'Crush Robotics'), team(2928, 'Viking Robotics', 'Viking'), team(5499, 'The Bay Orangutans', 'Bay Orangutans', 'Orangutans'),
  )),
]
