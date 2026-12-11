import { questionSet } from './defineQuestion'

const q = questionSet('Teams, pits & culture')

export const culture = [
  q('first-core-values', 'Name one of the six FIRST Core Values.', ['coreValues', 'm2026'], {
    10: ['Teamwork'], 15: ['Fun'], 30: ['Innovation'], 60: ['Inclusion'], 85: ['Impact'], 100: ['Discovery'],
  }),
  q('rebuilt-drive-team-roles', 'Name one of the four official Drive Team roles in REBUILT.', ['m2026', 'drivers'], {
    10: [['Driver', 'Drive team driver', 'Operator', 'Robot operator']],
    30: [['Human Player', 'HP', 'Human']],
    60: [['Drive Coach', 'Coach']],
    100: [['Technician', 'Tech', 'Pit tech', 'Drive technician']],
  }),
  q('machine-attribute-awards', 'Name an award listed under Machine Attributes in FIRST’s FRC awards guide.', ['machineAwards', 'awards26'], {
    10: [['Excellence in Engineering Award', 'Excellence in Engineering', 'Engineering Excellence']],
    15: [['Autonomous Award', 'Autonomous', 'Auto Award']],
    30: [['Creativity Award', 'Creativity', 'Creative Award']],
    60: [['Innovation in Control Award', 'Innovation in Control', 'IIC']],
    85: [['Quality Award', 'Quality']],
    100: [['Industrial Design Award', 'Industrial Design']],
  }),
  q('field-staff-key-roles', 'Name one of the three key field-side volunteer roles listed in the REBUILT manual.', ['m2026'], {
    10: [['Head Referee', 'Head ref', 'Head ref official', 'HR']],
    30: [['FIRST Technical Advisor', 'FTA', 'Technical Advisor']],
    100: [['Field Supervisor', 'Field manager']],
  }),
  q('driver-selection-guide', 'Name a consideration heading in FIRST’s Selecting Drive Team Members guide.', ['drivers'], {
    10: ['Communication'],
    15: [['Talent vs. Experience', 'Talent', 'Experience', 'Talent and experience', 'Talent versus experience']],
    30: [['Knowledge', 'Rules knowledge', 'Knowledge of rules']],
    60: [['Composure', 'Remaining calm', 'Calm under pressure']],
    100: [['Interactions', 'Interaction', 'Respectful interactions', 'Interactions with other teams']],
  }),
  q('citrus-goal-categories', 'Name one of the five team goal categories in the FIRST guide by teams 581 and 1678.', ['teamGoals'], {
    10: [['Robot', 'Robot performance', 'Robot functionality']],
    15: [['Awards', 'Award goals']],
    30: [['Competition Result', 'Competition results', 'Competitive success', 'Competition performance']],
    60: [['Community Impact', 'Impact', 'Community outreach', 'Outreach']],
    100: [['Student Outcomes', 'Student outcome', 'Student learning', 'Student growth']],
  }),
  q('citrus-match-collection-modes', 'Name one of Citrus Circuits’ three Match Collection app modes in 2024.', ['citrusScouting'], {
    10: [['Objective Collection', 'Objective', 'Objective scouting']],
    30: [['Subjective Collection', 'Subjective', 'Subjective scouting']],
    100: [['Playoffs Scouting', 'Playoff scouting', 'Playoffs', 'Playoff']],
  }),
  q('woodie-flowers-awards', 'Name a Woodie Flowers recognition for an FRC mentor.', ['submittedAwards', 'awards26'], {
    30: [['Woodie Flowers Award', 'Woodie Flowers', 'WFA', 'Championship Woodie Flowers Award']],
    100: [['Woodie Flowers Finalist Award', 'Woodie Flowers Finalist', 'WFFA']],
  }),
  q('simbotics-seminar-topics', 'Name a topic Team 1114 announced for its original 2014 Simbot Seminar Series.', ['simbotSeminars'], {
    10: [['Drivetrain Design', 'Drivetrain', 'Drive train', 'Drivetrain engineering']],
    15: [['Scouting & Match Strategy', 'Scouting', 'Match strategy', 'Scouting and match strategy']],
    30: [['Running an FRC Team', 'Running a team', 'Team management', 'Running a FIRST team']],
    60: [['Strategic Design', 'Design strategy']],
    85: [['The Chairman’s Award', 'Chairmans award', 'Chairmans']],
    100: [['Controls / 2015 Beta Control System', 'Controls', '2015 beta control system', 'Control system beta']],
  }),
  q('unearthed-fll-divisions', 'Name one of the three FIRST LEGO League divisions in the 2025–26 UNEARTHED season.', ['fllArchive'], {
    10: [['Challenge', 'FLL Challenge', 'FIRST LEGO League Challenge']],
    30: [['Explore', 'FLL Explore', 'FIRST LEGO League Explore']],
    100: [['Discover', 'FLL Discover', 'FIRST LEGO League Discover']],
  }),
  q('official-drive-coach-paths', 'According to the drive-coach guide, what kind of team member can be a Drive Coach? Name either.', ['coach', 'm2026'], {
    30: [['Adult', 'Adult mentor', 'Mentor', 'Non-student']],
    100: [['Student', 'Youth', 'High school student', 'Student member']],
  }),
  q('wolverines-preseason-subteams', 'Name one of the four subteams the Wolverines listed in their January 2026 preseason update.', ['wolverineThread'], {
    10: [['Programming', 'Software', 'Programming subteam']],
    30: [['Design', 'Robot design', 'Design subteam']],
    60: [['Outreach', 'Outreach subteam', 'Community outreach']],
    100: [['Finance', 'Finance subteam', 'Finances']],
  }),
  q('team-goals-coauthors', 'Name either FRC team that co-wrote FIRST’s 2025 team goal-setting guide.', ['teamGoals'], {
    30: [['Citrus Circuits', 'Citrus', '1678', 'Team 1678', 'FRC 1678', 'FRC Team 1678']],
    100: [['Blazing Bulldogs', 'The Blazing Bulldogs', '581', 'Team 581', 'FRC 581', 'FRC Team 581']],
  }),
  q('citrus-primary-subteams', 'Name one of Citrus Circuits’ six primary subteams.', ['citrusSubteams'], {
    10: [['Hardware Design', 'Mechanical design', 'CAD', 'Design']],
    15: [['Software Scouting', 'Scouting software', 'Scouting']],
    30: [['Software Robot', 'Robot software', 'Robot programming', 'Programming']],
    60: [['Hardware Electrical', 'Electrical', 'Electronics'], ['Hardware Fabrication', 'Fabrication', 'Machining']],
    100: [['Business and Media', 'BaM', 'Business and media subteam']],
  }),
  q('goal-setting-smart-words', 'Spell out one letter of SMART in the FIRST team goal-setting guide.', ['teamGoals'], {
    10: ['Specific'], 30: ['Measurable'], 60: [['Attainable', 'Achievable'], 'Relevant'], 100: [['Time-Bound', 'Time bound', 'Time based', 'Timely']],
  }),
  q('rebuilt-referee-card-colors', 'Name one of the two disciplinary card colors used by REBUILT referees.', ['m2026'], {
    30: [['Yellow', 'Yellow card']],
    100: [['Red', 'Red card']],
  }),
  q('first-two-philosophies', 'Name either of the two FIRST philosophies expressed through its Core Values.', ['coreValues', 'm2026'], {
    30: [['Gracious Professionalism', 'GP']],
    100: [['Coopertition', 'Co-opertition', 'Coopertition philosophy']],
  }),
  q('first-programs', 'Name one of the three competition programs in FIRST’s 2025–26 youth program lineup.', ['programs', 'fllArchive'], {
    10: [['FIRST Robotics Competition', 'FRC']],
    30: [['FIRST Tech Challenge', 'FTC']],
    100: [['FIRST LEGO League', 'FLL', 'LEGO League']],
  }),
  q('drive-team-match-discussion', 'What does FIRST’s driver selection guide call the after-match discussion about what to improve?', ['drivers'], {
    100: [['Debrief', 'Debriefing', 'Post-match debrief', 'After-match debrief', 'Post match review']],
  }),
  q('smart-example-topics', 'Name a topic from the three worked SMART-goal examples in FIRST’s team goal-setting guide.', ['teamGoals'], {
    10: [['Scouting', 'Scouting goals']],
    30: [['Robot Performance', 'Robot', 'Robot performance goals']],
    100: [['Communication', 'Team communication']],
  }),
  q('citrus-secondary-subteams', 'Name one of the two optional secondary subteams listed by Citrus Circuits.', ['citrusSubteams'], {
    30: [['Strategy', 'Strategy subteam']],
    100: [['Impact Award', 'Impact', 'FIRST Impact', 'Impact Award subteam']],
  }),
  q('citrus-collection-apps', 'Name a data-collection app Citrus Circuits used at competitions in 2024.', ['citrusScouting'], {
    10: [['Match Collection', 'Match scouting app', 'Match Collection app']],
    30: [['Pit Collection', 'Pit scouting app', 'Pit Collection app']],
    100: [['Stand Strategist', 'Stand strategy', 'Stands strategist', 'Stand Strategist app']],
  }),
  q('open-alliance-shared-files', 'Name either robot project resource Team 1757 linked in the first post of its 2026 Open Alliance thread.', ['wolverineThread'], {
    30: [['CAD', '2026 CAD', 'Onshape', 'Robot CAD', 'CAD drawings']],
    100: [['Code Base', 'Codebase', 'Code', '2026 code base', 'GitHub', 'Robot code']],
  }),
  q('first-cultural-awards', 'Name one of the three FRC team awards judges group as Cultural Awards.', ['judgeGuide', 'awards26'], {
    10: [['FIRST Impact Award', 'Impact Award', 'Impact', 'FIA']],
    30: [['Engineering Inspiration Award', 'Engineering Inspiration', 'EI']],
    100: [['Rookie All-Star Award', 'Rookie All-Star', 'RAS', 'Rookie All Star']],
  }),
  q('first-event-host-city', 'In what New Hampshire city was the first FRC competition held in 1992?', ['firstHistory', 'firstEvent'], {
    100: [['Manchester', 'Manchester NH', 'Manchester New Hampshire']],
  }),
  q('deans-list-2026-stages', 'Name a status awarded through FIRST Dean’s List for FRC in 2026.', ['deansList', 'awards26'], {
    10: [['Winner', 'Dean’s List Winner', 'FIRST Dean’s List Winner']],
    30: [['Finalist', 'Dean’s List Finalist', 'FIRST Dean’s List Finalist']],
    100: [['Semi-Finalist', 'Dean’s List Semi-Finalist', 'District Championship Dean’s List Semi-Finalist']],
  }),
  q('question-box-authority', 'Which official has final authority over REBUILT match scores, penalties, and cards?', ['m2026', 'coach'], {
    100: [['Head Referee', 'Head ref', 'Head official', 'HR']],
  }),
  q('citrus-scouting-data-stages', 'Name a stage of the data process in Citrus Circuits’ 2024 scouting whitepaper.', ['citrusScouting'], {
    10: [['Collection', 'Collecting data', 'Data collection']],
    30: [['Processing', 'Data processing', 'Process data']],
    100: [['Visualization', 'Visualisation', 'Data visualization', 'Visualize data']],
  }),
]
