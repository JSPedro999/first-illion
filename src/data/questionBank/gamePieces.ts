import { questionSet } from './defineQuestion'

const q = questionSet('Game pieces')
const vintage = ['early', 'eagles'] as const

const fuel = ['Fuel', 'Fuel ball', 'Fuel balls'] as const
const coral = ['Coral', 'Coral pipe', 'PVC coral'] as const
const algae = ['Algae', 'Algae ball'] as const
const cargo = ['Cargo', 'Cargo ball', 'Cargo balls'] as const
const cone = ['Cone', 'Cones', 'Yellow cone', 'Traffic cone'] as const
const cube = ['Cube', 'Cubes', 'Purple cube', 'Inflatable cube'] as const
const note = ['Note', 'Notes', 'Regular note', 'Orange ring'] as const
const highNote = ['High Note', 'High Notes', 'Taped note', 'Spotlight note'] as const
const hatch = ['Hatch Panel', 'Hatch', 'Hatch panels'] as const
const gear = ['Gear', 'Gears', 'Plastic gear'] as const
const powerCell = ['Power Cell', 'Power Cells'] as const
const powerCube = ['Power Cube', 'Power Cubes'] as const
const disc = ['Disc', 'Discs', 'Disk', 'Disks', 'Frisbee', 'Flying disc'] as const
const boulder = ['Boulder', 'Boulders'] as const

export const gamePieces = [
  q('pieces-2025-26', 'Name a scoring piece from REEFSCAPE or REBUILT.', ['m2025', 'm2026'], {
    10: [fuel], 30: [coral], 100: [algae],
  }),
  q('pieces-recycle-rush', 'Name one of the three categories of scoring objects in 2015 Recycle Rush.', ['m2015', 'argos'], {
    10: [['Tote', 'Totes', 'Grey tote', 'Gray tote', 'Yellow tote']],
    30: [['Recycling Container', 'Recycling bin', 'Recycle bin', 'Recycling container', 'RC', 'Trash can']],
    100: [['Litter', 'Pool noodle', 'Noodle', 'Pool noodles']],
  }),
  q('pieces-logo-motion', 'Name a 2011 LOGO MOTION scoring tube, either a logo shape or the special autonomous tube.', ['m2011', ...vintage], {
    10: [['Circle', 'Round tube', 'Circle tube', 'Circular tube', 'Ring']],
    15: [['Ubertube', 'Uber', 'Uber tubes', 'Yellow tube', 'Auto tube']],
    60: [['Triangle', 'Triangle tube', 'Triangular tube']],
    100: [['Square', 'Square tube']],
  }),
  q('pieces-hatch-cargo', 'Name one of the two game pieces in 2019 DESTINATION: DEEP SPACE.', ['m2019', 'argos'], {
    10: [cargo], 100: [hatch],
  }),
  q('pieces-crescendo', 'Name a kind of game piece described in section 5.7 of the CRESCENDO manual.', ['m2024'], {
    10: [note], 100: [highNote],
  }),
  q('pieces-steamworks', 'Name a game piece robots handled in 2017 FIRST STEAMWORKS.', ['m2017', 'argos'], {
    10: [gear], 100: [fuel],
  }),
  q('pieces-2016-18', 'Name a game piece from FIRST Stronghold, FIRST Steamworks, or FIRST Power Up.', ['m2016', 'm2017', 'm2018'], {
    10: [powerCube], 30: [gear], 60: [fuel], 100: [boulder],
  }),
  q('pieces-rack-n-roll', 'What was one of the three named kinds of inflatable tubes in 2007 Rack ’N’ Roll?', ['m2007', 'adambots07'], {
    10: [['Ringer', 'Ringers']], 60: [['Keeper', 'Keepers', 'White-banded tube']], 100: [['Spoiler', 'Spoilers', 'Black tube']],
  }),
  q('pieces-lunacy', 'Name one of the three types of game piece in 2009 LUNACY.', ['m2009', 'adambots09'], {
    10: [['Moon Rock', 'Moon Rocks', 'Orbit ball']], 30: [['Super Cell', 'Super Cells']], 100: [['Empty Cell', 'Empty Cells']],
  }),
  q('pieces-rapid-charged', 'Name a game piece from 2022 RAPID REACT or 2023 CHARGED UP.', ['m2022', 'm2023', 'argos'], {
    10: [cube], 30: [cargo], 100: [cone],
  }),
  q('pieces-ball-sports', 'From 2010 through 2014, name a kind of ball used to score in an FRC game.', [...vintage, 'm2014'], {
    10: [['Soccer ball', 'Soccer', 'Football', 'Footballs']],
    30: [['Basketball', 'Foam basketball', 'Basketballs']],
    100: [['Exercise ball', 'Exercise balls', 'Yoga ball', 'Swiss ball', 'Stability ball', 'Inflatable exercise ball']],
  }),
  q('pieces-ultimate-colors', 'Name a color of scoring disc used in 2013 ULTIMATE ASCENT.', ['m2013', 'lynbrookManual'], {
    10: [['White', 'White disc']], 60: [['Red', 'Red disc']], 100: [['Blue', 'Blue disc']],
  }),
  q('pieces-rug-rage', 'In 1993 Rug Rage, name either the five-point or one-point kind of ball.', vintage, {
    30: [['Air-filled kickball', 'Kickball', 'Air filled ball', 'Large ball', 'Air filled kick ball']],
    100: [['Water-filled ball', 'Water ball', 'Small ball', 'Water filled balls']],
  }),
  q('pieces-balls-2019-22', 'Name a ball-shaped scoring piece from 2019 through 2022. Give its FRC game name.', ['m2019', 'm2020', 'm2022'], {
    10: [cargo], 100: [powerCell],
  }),
  q('pieces-flat-disc', 'Name the flat disc-shaped piece from 2013 ULTIMATE ASCENT or 2019 DEEP SPACE.', ['m2013', 'm2019'], {
    30: [hatch], 100: [disc],
  }),
  q('pieces-algae-path', 'Name a place where an alliance could score ALGAE in REEFSCAPE.', ['m2025', 'argos'], {
    30: [['Net', 'Barge net', 'Barge']], 100: [['Processor', 'Algae processor']],
  }),
  q('pieces-pulp-atine', 'What did Citrus Circuits’ Emperor Pulp-atine collect and store in 2020? Give the piece’s official name.', ['citrusRobots', 'm2020'], {
    100: [powerCell],
  }),
  q('pieces-floppies', 'What did the 1999 Double Trouble rules call the small pillow-like items teams scored?', vintage, {
    100: [['Floppies', 'Floppy', 'Floppy disks', 'Floppy discs']],
  }),
  q('pieces-power-cube-crate', 'A POWER CUBE in 2018 was built from what everyday container covered in yellow fabric?', ['m2018', 'argos'], {
    100: [['Milk crate', 'Plastic milk crate', 'Milk crates', 'Crate', 'Plastic crate']],
  }),
  q('pieces-ramp-size', 'Name either vinyl ball diameter in 1995 Ramp ’N’ Roll, in inches.', vintage, {
    60: [['24 inches', '24', '24 in', '2 feet', 'two feet', 'twenty four inches', 'twenty four']],
    100: [['30 inches', '30', '30 in', '2.5 feet', 'two and a half feet', 'thirty inches', 'thirty']],
  }),
  q('pieces-high-note-tape', 'How many white tape strips identified a HIGH NOTE in CRESCENDO?', ['m2024'], {
    100: [['Three', '3', '3 strips', 'Three strips', 'Three pieces']],
  }),
  q('pieces-steamworks-goals', 'Name one of the two efficiency goals on the 2017 STEAMWORKS Boiler.', ['m2017', 'argos'], {
    30: [['High Efficiency Goal', 'High goal', 'High efficiency', 'Upper goal', 'High']],
    100: [['Low Efficiency Goal', 'Low goal', 'Low efficiency', 'Lower goal', 'Low']],
  }),
  q('pieces-basketball-hoops', 'How many scoring hoops were at each end of the 2012 Rebound Rumble field?', ['early', 'rebound'], {
    100: [['Four', '4', 'Four hoops', '4 hoops', '4 baskets', 'Four baskets']],
  }),
  q('pieces-lunacy-target', 'What did LUNACY robots put their Moon Rocks into to score?', ['m2009', 'adambots09'], {
    100: [['Opponents’ trailers', 'Trailer', 'Trailers', 'Opponent trailer', 'Opposing trailers', 'Opponent’s trailer']],
  }),
  q('pieces-logo-motion-autonomous', 'What special tube was eligible to score in the autonomous period of LOGO MOTION?', ['m2011', 'argos'], {
    100: [['Ubertube', 'Uber', 'Uber tubes', 'Yellow tube', 'Auto tube']],
  }),
  q('pieces-truss-bonus', 'Name the 2014 scoring category for throwing over the Truss or the extra one for catching that throw.', ['m2014', 'aerial'], {
    30: [['Truss bonus', 'Truss', 'Truss throw', 'Truss points']],
    100: [['Catch bonus', 'Catch', 'Catching', 'Catch points', 'Catch across the truss']],
  }),
  q('pieces-first-frenzy-size', 'Name either ball diameter, in inches, in the 2004 FIRST Frenzy game summary.', vintage, {
    60: [['13 inches', '13', '13 in', 'thirteen', 'thirteen inches']],
    100: [['30 inches', '30', '30 in', 'thirty', 'thirty inches']],
  }),
  q('pieces-crescendo-diameter', 'What was the outside diameter of a standard CRESCENDO NOTE, in inches?', ['m2024', 'argos'], {
    100: [['14 inches', '14', '14 in', 'fourteen', 'fourteen inches', '1 foot 2 inches', '1 ft 2 in']],
  }),
]
