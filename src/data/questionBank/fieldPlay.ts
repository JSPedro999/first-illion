import { questionSet } from './defineQuestion'

const q = questionSet('Field & scoring')

export const fieldPlay = [
  q('rebuilt-main-structures', 'Name a REBUILT field element defined in sections 5.4–5.8 of the game manual.', ['m2026'], {
    10: [['Hub', 'The hub']],
    15: [['Tower', 'Climb tower', 'Tower climb']],
    30: [['Trench', 'Trenches']],
    60: [['Bump', 'Bumps', 'Ramp']],
    100: [['Depot', 'Fuel depot']],
  }),
  q('reefscape-rp', 'Name one of REEFSCAPE’s three special ranking point bonuses.', ['m2025'], {
    10: [['Coral RP', 'Coral', 'Coral bonus', 'Coral ranking point']],
    60: [['Auto RP', 'Auto', 'Autonomous RP', 'Auto bonus', 'Auto ranking point']],
    100: [['Barge RP', 'Barge', 'Barge bonus', 'Barge ranking point']],
  }),
  q('crescendo-note-goals', 'Name one CRESCENDO target where a robot could score a regular NOTE.', ['m2024', 'argos'], {
    10: [['Speaker', 'The speaker']], 30: [['Amp', 'The amp']], 100: [['Trap', 'The trap', 'Stage trap']],
  }),
  q('rebuilt-rp', 'Name one of the three bonus ranking points in REBUILT.', ['m2026'], {
    10: [['Energized RP', 'Energized', 'Energised', 'Energized ranking point']],
    15: [['Supercharged RP', 'Supercharged', 'Supercharged ranking point']],
    100: [['Traversal RP', 'Traversal', 'Traversal ranking point', 'Tower RP']],
  }),
  q('charged-up-endgame', 'Name a robot’s endgame status that earned points at or inside the CHARGED UP Community.', ['m2023', 'argos'], {
    10: [['Engaged', 'Engage', 'Engaged charge station', 'Balanced', 'Balance']],
    60: [['Docked', 'Dock', 'Docked on charge station']],
    100: [['Parked', 'Park', 'Parking', 'Park in community']],
  }),
  q('rapid-react-rung', 'Name one of the four scoring rungs on the RAPID REACT Hangar.', ['m2022', 'adambots22'], {
    10: [['High Rung', 'High']],
    15: [['Traversal Rung', 'Traversal', 'Highest rung']],
    60: [['Mid Rung', 'Middle rung', 'Mid', 'Middle']],
    100: [['Low Rung', 'Low', 'Lowest rung']],
  }),
  q('rebuilt-both-hubs-active', 'Name one REBUILT match segment when both Hubs can score at the same time.', ['m2026'], {
    10: [['End Game', 'Endgame', 'End']],
    30: [['Autonomous', 'Auto', 'Auto period']],
    100: [['Transition Shift', 'Transition', 'Transition period']],
  }),
  q('reefscape-barge-results', 'Name a robot result in the BARGE section of the REEFSCAPE score table.', ['m2025'], {
    10: [['Deep Cage', 'Deep', 'Deep climb', 'Deep hang']],
    60: [['Shallow Cage', 'Shallow', 'Shallow climb', 'Shallow hang']],
    100: [['Park', 'Parked', 'Barge park', 'Park in barge zone', 'Parking']],
  }),
  q('crescendo-rp', 'Name either of CRESCENDO’s two bonus ranking points.', ['m2024'], {
    30: [['Melody', 'Melody RP', 'Melody ranking point']],
    100: [['Ensemble', 'Ensemble RP', 'Ensemble ranking point']],
  }),
  q('rebuilt-tower-rungs', 'Name one of the three physical rungs on a REBUILT Tower.', ['m2026'], {
    10: [['High Rung', 'High', 'Top rung', 'Top']],
    60: [['Low Rung', 'Low', 'Bottom rung', 'Bottom']],
    100: [['Mid Rung', 'Mid', 'Middle rung', 'Middle']],
  }),
  q('charged-up-rp', 'Name a CHARGED UP bonus that independently earned a ranking point.', ['m2023'], {
    30: [['Activation Bonus', 'Activation', 'Activation RP', 'Activation ranking point']],
    100: [['Sustainability Bonus', 'Sustainability', 'Sustainability RP', 'Sustainability ranking point']],
  }),
  q('infinite-recharge-ports', 'Name one of the three Power Port scoring openings in INFINITE RECHARGE.', ['m2020', 'argos'], {
    10: [['Outer Port', 'Outer', 'Outer goal']],
    30: [['Inner Port', 'Inner', 'Inner goal']],
    100: [['Bottom Port', 'Bottom', 'Low port', 'Lower port', 'Bottom goal']],
  }),
  q('power-up-powers', 'Name one of the three Power Ups an alliance could buy with cubes in 2018.', ['m2018'], {
    10: ['Boost'], 30: ['Levitate'], 100: ['Force'],
  }),
  q('stronghold-defenses', 'Name one of the nine defenses in 2016 FIRST Stronghold.', ['m2016', 'neutrino'], {
    10: [['Low Bar', 'The low bar']],
    15: [['Portcullis', 'The portcullis']],
    30: [['Drawbridge', 'Draw bridge'], ['Moat', 'The moat']],
    60: [['Rock Wall', 'Rockwall'], ['Sally Port', 'Sally door']],
    85: [['Cheval de Frise', 'Cheval', 'CDF'], 'Ramparts'],
    100: ['Rough Terrain'],
  }),
  q('rebuilt-outpost-bins', 'Name either of the two FUEL-holding features in the REBUILT Outpost.', ['m2026'], {
    30: [['Chute', 'Outpost chute', 'Fuel chute']],
    100: [['Corral', 'Outpost corral', 'Fuel corral', 'Corral bin']],
  }),
  q('reefscape-reef-surfaces', 'Name a type of surface on the REEF where a CORAL could score.', ['m2025', 'argos'], {
    10: [['Branch', 'Branches', 'Reef branch', 'Peg', 'Reef peg']],
    100: [['Trough', 'L1 trough', 'Reef trough', 'Level 1 trough', 'L1', 'Level 1']],
  }),
  q('crescendo-zones', 'Name a CRESCENDO field marking with a name ending in “Zone.”', ['m2024'], {
    10: ['Stage Zone'], 30: ['Amp Zone'], 60: ['Source Zone'],
    100: [['Robot Starting Zone', 'Starting zone', 'Robot start zone']],
  }),
  q('charged-up-node-types', 'Name one of the three NODE types in a CHARGED UP Grid.', ['m2023'], {
    10: [['Cone Node', 'Cone nodes', 'Cone']],
    30: [['Cube Node', 'Cube nodes', 'Cube']],
    100: [['Hybrid Node', 'Hybrid nodes', 'Hybrid', 'Hybrid shelf']],
  }),
  q('deep-space-cargo-targets', 'Name either type of structure where robots could score Cargo in DEEP SPACE.', ['m2019', 'argos'], {
    30: [['Rocket', 'Rockets', 'Rocket ship']],
    100: [['Cargo Ship', 'Cargo ships', 'Cargoship']],
  }),
  q('ultimate-ascent-goals', 'Name one of the four goal types in 2013 ULTIMATE ASCENT.', ['m2013', 'ultimate'], {
    10: [['High Goal', 'High', 'Top goal']],
    15: [['Pyramid Goal', 'Pyramid']],
    60: [['Middle Goal', 'Middle', 'Mid goal', 'Mid']],
    100: [['Low Goal', 'Low', 'Bottom goal']],
  }),
  q('rapid-react-bonuses', 'Name a RAPID REACT bonus that independently earned a ranking point.', ['m2022', 'adambots22'], {
    30: [['Cargo Bonus', 'Cargo RP', 'Cargo ranking point']],
    100: [['Hangar Bonus', 'Hangar RP', 'Hangar ranking point']],
  }),
  q('rebuilt-two-zones', 'Name either REBUILT field marking whose official name ends in “Zone.”', ['m2026'], {
    30: [['Neutral Zone', 'Neutral']], 100: [['Alliance Zone', 'Alliance']],
  }),
  q('reefscape-named-areas', 'Name a REEFSCAPE field marking whose official name ends in “Area.”', ['m2025'], {
    10: ['Coral Station Area'], 30: ['Alliance Area'], 100: ['Processor Area'],
  }),
  q('rebuilt-auto-winner-shifts', 'You outscore your opponent in AUTO FUEL. Name a numbered REBUILT shift when your Hub is active.', ['m2026'], {
    60: [['Shift 2', 'Second shift', '2', 'Two', 'Alliance shift 2']],
    100: [['Shift 4', 'Fourth shift', '4', 'Four', 'Alliance shift 4']],
  }),
  q('crescendo-stage-achievements', 'Name a robot achievement that earned STAGE points in CRESCENDO, apart from scoring a Note.', ['m2024'], {
    10: [['Onstage', 'Onstage unspotlit', 'On stage', 'Hang', 'Climb']],
    30: [['Harmony', 'Shared chain', 'Harmonize']],
    60: [['Spotlit Onstage', 'Spotlit', 'Spotlighting', 'Spotlight', 'Onstage spotlit']],
    100: [['Park', 'Parked', 'Parking']],
  }),
  q('charged-up-substation-types', 'Name one of the two Substation types in CHARGED UP.', ['m2023'], {
    30: [['Double Substation', 'Double']],
    100: [['Single Substation', 'Single']],
  }),
  q('infinite-recharge-control', 'Name one of the two named Control Panel tasks in INFINITE RECHARGE.', ['m2020', 'wildstang'], {
    30: [['Rotation Control', 'Rotation', 'Spin the wheel', 'Spin panel']],
    100: [['Position Control', 'Position', 'Color control', 'Colour control']],
  }),
  q('rapid-react-auto-quintet', 'What did RAPID REACT call scoring at least five alliance Cargo in AUTO?', ['m2022', 'adambots22'], {
    100: [['Quintet', 'Auto quintet', 'Cargo quintet']],
  }),
]
