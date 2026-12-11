import { questionSet } from './defineQuestion'

const q = questionSet('Robot software')

export const software = [
  q('pid-terms', 'Spell out one of the three terms in PID control.', ['wpiPid'], {
    10: [['Proportional', 'Proportion', 'Proportional term']],
    30: [['Integral', 'Integration', 'Integral term']],
    100: [['Derivative', 'Differentiation', 'Derivative term']],
  }),
  q('citrus-languages', 'Name a programming language Citrus Circuits lists for its robot or scouting software subteams.', ['citrusSubteams'], {
    10: ['Java'], 30: [['Python', 'Python 3', 'Py']], 100: ['Kotlin'],
  }),
  q('command-lifecycle', 'Name one of WPILib’s four command lifecycle methods.', ['wpiCommands'], {
    10: [['execute', 'Execution']],
    30: [['initialize', 'Initialise', 'Init', 'Initialization']],
    60: [['end', 'End command']],
    100: [['isFinished', 'Finished', 'Is it finished']],
  }),
  q('parallel-compositions', 'Name one of WPILib’s three ways of composing commands that run in parallel.', ['wpiCompose'], {
    10: [['Parallel', 'ParallelCommandGroup', 'alongWith', 'Parallel group']],
    60: [['Race', 'ParallelRaceGroup', 'raceWith', 'Race group']],
    100: [['Deadline', 'ParallelDeadlineGroup', 'deadlineWith', 'Deadline group']],
  }),
  q('wpi-2026-dashboards', 'Name a dashboard on WPILib’s 2026 “Included Dashboards” list.', ['wpiDashboard'], {
    10: ['Shuffleboard'],
    15: ['Elastic'],
    30: [['SmartDashboard', 'Smart']],
    60: [['AdvantageScope', 'Advantage Scope']],
    85: ['Glass'],
    100: [['LabVIEW Dashboard', 'LabVIEW', 'NI Dashboard']],
  }),
  q('wpi-filters', 'Name one of the four tools with a dedicated WPILib Filters tutorial page.', ['wpiControls'], {
    10: [['Slew Rate Limiter', 'Slew limiter', 'Slew rate', 'Rate limiter']],
    30: [['Debouncer', 'Debounce']],
    60: [['Median Filter', 'Median']],
    100: [['Linear Filter', 'Linear']],
  }),
  q('orientation-angles', 'Name one of the three Euler angles described in WPILib’s robot rotation conventions.', ['wpiCoordinate'], {
    10: [['Yaw', 'Heading', 'Z rotation']],
    30: [['Pitch', 'Y rotation']],
    100: [['Roll', 'X rotation']],
  }),
  q('wpi-unit-languages', 'Name a language with a dedicated WPILib Units Library guide.', ['wpiBasics'], {
    30: ['Java'],
    100: [['C++', 'Cpp', 'C plus plus']],
  }),
  q('geometry-title', 'Name one of the three robot geometry terms in the title of WPILib’s introductory Pose guide.', ['wpiGeometry'], {
    10: [['Pose', 'Pose2d', 'Pose3d']],
    30: [['Rotation', 'Rotation2d', 'Rotation3d']],
    100: [['Translation', 'Translation2d', 'Translation3d']],
  }),
  q('trigger-logic', 'Name a boolean operation WPILib’s Trigger guide uses to combine or invert button conditions.', ['wpiTriggers'], {
    10: [['AND', 'Logical and', 'Conjunction']],
    30: [['OR', 'Logical or', 'Disjunction']],
    100: [['Negate', 'NOT', 'Logical not', 'Negation', 'Invert']],
  }),
  q('wpilib-control-tuning-mechanisms', 'Name a mechanism with its own WPILib controller tuning tutorial.', ['wpiControls'], {
    10: [['Flywheel', 'Flywheel shooter', 'Flywheel velocity']],
    30: [['Elevator', 'Vertical elevator']],
    60: [['Arm', 'Vertical arm', 'Pivoting arm']],
    100: [['Turret', 'Rotating turret']],
  }),
  q('feedforward-class-types', 'Name one of the three feedforward classes in WPILib’s Feedforward Control guide.', ['wpiFeedforward'], {
    10: [['SimpleMotorFeedforward', 'Simple motor', 'Motor feedforward']],
    30: [['ElevatorFeedforward', 'Elevator', 'Elevator feedforward']],
    100: [['ArmFeedforward', 'Arm', 'Arm feedforward']],
  }),
  q('linear-filter-factories', 'Name a built-in filter type in WPILib’s Linear Filters guide.', ['wpiLinear'], {
    10: [['Moving average', 'MovingAverage', 'Running average', 'Rolling average']],
    60: [['High pass', 'HighPass', 'High pass filter']],
    100: [['Single Pole IIR', 'SinglePoleIIR', 'IIR', 'Single pole low pass', 'Low pass', 'Exponential moving average']],
  }),
  q('kitbot-2026-code-language', 'What language did FIRST provide for its official 2026 KitBot starter code?', ['kitbot'], {
    100: ['Java'],
  }),
  q('orion-vision-pipeline', 'Which vision package did Team 1757 run for Orion’s turret-mounted REBUILT camera?', ['wolverines', 'wolverineThread'], {
    100: [['PhotonVision', 'Photon', 'PhotonVision pipeline']],
  }),
  q('networktables-send-receive', 'Name a NetworkTables action for sending or receiving a topic’s live updates.', ['wpiNetwork'], {
    30: [['Publish', 'Publisher', 'Publishing', 'Pub']],
    100: [['Subscribe', 'Subscriber', 'Subscribing', 'Sub']],
  }),
  q('coordinate-positive-directions', 'Name a positive axis direction in WPILib’s standard robot coordinate frame.', ['wpiCoordinate'], {
    10: [['Forward', 'Ahead', 'Front', 'Positive X', 'X', 'North']],
    30: [['Up', 'Upward', 'Positive Z', 'Z']],
    100: [['Left', 'Leftward', 'Positive Y', 'Y', 'West']],
  }),
  q('timedrobot-mode-commands', 'Name a mode-specific periodic callback in WPILib’s TimedRobot class.', ['wpiTimed'], {
    10: [['teleopPeriodic', 'Teleop periodic', 'Teleoperated periodic']],
    30: [['autonomousPeriodic', 'Auto periodic', 'Autonomous periodic']],
    60: [['disabledPeriodic', 'Disabled periodic']],
    100: [['testPeriodic', 'Test periodic']],
  }),
  q('wait-commands', 'Name a built-in WPILib command class that waits for time or a condition.', ['wpiWait', 'wpiCommands'], {
    30: [['WaitCommand', 'Wait', 'WaitSeconds', 'Time wait']],
    100: [['WaitUntilCommand', 'Wait until', 'Conditional wait']],
  }),
  q('third-party-driver-dashboards', 'Name a tool in the “External Dashboards” section of WPILib’s 2026 dashboard guide.', ['wpiDashboard'], {
    10: [['FRC Web Components', 'FRC web', 'FRC web dashboard', 'FRCWC', 'Web Components']],
    60: ['QDash'],
    100: ['Reflect'],
  }),
  q('wpi-build-plugin', 'Name the Gradle plugin that builds and deploys the standard Java or C++ FRC robot project.', ['wpiGradle'], {
    100: [['GradleRIO', 'Gradle RIO', 'GradleRIO plugin', 'edu.wpi.first.GradleRIO']],
  }),
  q('wpi-alliance-class', 'What WPILib class provides getAlliance() so robot code can read the alliance color?', ['wpiAlliance'], {
    100: [['DriverStation', 'Driver Station class', 'DS', 'wpilib.DriverStation']],
  }),
  q('rebuilt-apriltag-family', 'What AprilTag family did the REBUILT field use?', ['m2026'], {
    100: [['36h11', 'tag36h11', 'AprilTag 36h11']],
  }),
  q('citrus-robot-automation', 'Name one of the three automation examples Citrus Circuits gives for its robot software subteam.', ['citrusSubteams'], {
    10: [['Path following', 'Path tracking', 'Trajectory following', 'Following paths']],
    30: [['Alignment', 'Auto alignment', 'Auto align', 'Robot alignment']],
    100: [['Motion profiling', 'Motion profile', 'Motion profiles']],
  }),
  q('citrus-vision-projects', 'Name one of Citrus Circuits’ two other robot software projects beyond motion automation.', ['citrusSubteams'], {
    30: [['Object detection', 'Object recognition', 'Detecting objects']],
    100: [['Position estimation', 'Pose estimation', 'Localization', 'Localisation']],
  }),
  q('wpi-simulation-types', 'Name a class or model from WPILib’s list of physics simulation classes.', ['wpiSim'], {
    10: [['FlywheelSim', 'Flywheel', 'Flywheel simulation']],
    15: [['DifferentialDrivetrainSim', 'Differential drivetrain', 'Tank drive sim', 'Differential drive']],
    30: [['ElevatorSim', 'Elevator', 'Elevator simulation']],
    60: [['SingleJointedArmSim', 'Arm simulation', 'Single jointed arm', 'Single joint arm']],
    85: [['BatterySim', 'Battery', 'Battery simulation']],
    100: [['LinearSystemSim', 'Linear system', 'Linear system simulation']],
  }),
  q('wpi-sysid-term', 'What does the FRC software tool name SysId stand for?', ['wpiControls'], {
    100: [['System Identification', 'System ID', 'System identifier']],
  }),
  q('driver-station-log-extensions', 'Name one of the two file extensions generated by the FRC Driver Station for logs.', ['wpiDsLogs'], {
    30: [['.dslog', 'Driver Station log file']],
    100: [['.dsevents', 'Driver Station event file', 'dsevent']],
  }),
]
