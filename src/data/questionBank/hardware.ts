import { questionSet } from './defineQuestion'

const q = questionSet('Robot hardware')

export const hardware = [
  q('wpi-hardware-sensors', 'Name a sensing device with its own page in WPILib’s Sensors hardware chapter.', ['wpiSensors'], {
    10: [['Encoder', 'Encoders', 'Rotary encoder', 'Absolute encoder', 'Relative encoder', 'Quadrature encoder']],
    15: [['LIDAR', 'Laser radar', 'Lidar sensor', 'Laser scanner']],
    30: [['Gyroscope', 'Gyro', 'Pigeon', 'Pigeon 2', 'navX']],
    60: [['Proximity Switch', 'Limit switch', 'Beam break', 'Photoelectric switch', 'Proximity sensor'], ['Accelerometer', 'Acceleration sensor']],
    85: [['Ultrasonic', 'Ultrasonic sensor', 'Sonar'], ['Potentiometer', 'Pot', 'Analog potentiometer', 'Linear potentiometer']],
    100: [['Triangulating Rangefinder', 'Optical triangulation sensor', 'Infrared rangefinder', 'Triangulating distance sensor', 'IR rangefinder']],
  }),
  q('rio-serial-buses', 'Name a serial bus supported by the roboRIO, per WPILib’s Serial Buses guide.', ['wpiSerial'], {
    10: [['CAN bus', 'CAN', 'Controller Area Network']],
    15: [['I²C', 'I2C', 'IIC', 'Inter Integrated Circuit']],
    30: [['SPI', 'Serial Peripheral Interface']],
    60: [['USB Host', 'USB', 'USB A', 'USB Type A']],
    100: [['RS-232', '232', 'UART', 'Serial port']],
  }),
  q('wpi-distribution', 'Name a power distribution assembly in WPILib’s Hardware Component Overview.', ['wpiHardware'], {
    10: [['REV Power Distribution Hub', 'PDH', 'REV PDH', 'Power Distribution Hub']],
    30: [['CTRE Power Distribution Panel', 'PDP', 'CTRE PDP', 'Power Distribution Panel', 'PDP 1.0']],
    85: [['CTRE Power Distribution Panel 2.0', 'PDP 2', 'PDP 2.0', 'CTRE PDP 2.0']],
    100: [['AndyMark Power Distribution Board', 'Power Distribution Board', 'AndyMark PDB', 'PDB']],
  }),
  q('wpi-pneumatic-modules', 'Name one of the two pneumatic control devices in WPILib’s Hardware Component Overview.', ['wpiHardware'], {
    30: [['REV Pneumatic Hub', 'Pneumatic hub', 'Pneumatics hub', 'REV PH', 'PH']],
    100: [['CTRE Pneumatics Control Module', 'Pneumatics control module', 'Pneumatic control module', 'PCM', 'CTRE PCM']],
  }),
  q('frc-ato-breaker-ratings', 'Name an amp rating of a REV ATO breaker listed in the WPILib hardware overview.', ['wpiHardware'], {
    10: [['40 A', '40', '40 amps', 'Forty']],
    30: [['20 A', '20', '20 amps', 'Twenty']],
    60: [['30 A', '30', '30 amps', 'Thirty']],
    100: [['10 A', '10', '10 amps', 'Ten']],
  }),
  q('rebuilt-rev-motors', 'Name a REV motor specifically listed in REBUILT’s R501 motor table.', ['m2026'], {
    10: [['NEO Brushless', 'Neo', 'NEO brushless motor', 'NEO 1.0', 'NEO 1.1', 'REV-21-1650', 'REV-21-1653']],
    15: [['NEO Vortex', 'Vortex', 'REV-21-1652']],
    60: [['NEO 550', '550', 'REV-21-1651']],
    100: [['HD Hex', 'HD Hex Motor', 'REV-41-1291']],
  }),
  q('rebuilt-wcp-motors', 'Name a motor listed under West Coast Products in the REBUILT motor table.', ['m2026'], {
    10: [['Kraken X60', 'X60', 'WCP-0940']],
    60: [['Kraken X44', 'X44', 'WCP-0941']],
    100: [['RS775 Pro', '775 Pro', 'RS 775 Pro', '217-4347']],
  }),
  q('rebuilt-andymark-motors', 'Name a motor listed under AndyMark in REBUILT’s R501 motor table.', ['m2026'], {
    10: [['NeveRest', 'Neverest motor', 'am-3104']],
    30: [['RedLine Motor', 'Redline', 'am-3775', 'am-3775a']],
    60: [['Snow Blower Motor', 'Snow blower', 'am-2235', 'am-2235a']],
    85: [['9015', 'AndyMark 9015', 'am-0912']],
    100: [['PG', 'PG gearmotor', 'AndyMark PG', 'am-2161', 'am-2765', 'am-2194', 'am-2766']],
  }),
  q('orion-canivore-devices', 'Name one of the four device types Team 1757 wired to Orion’s CANivore bus.', ['wolverines', 'wolverineThread'], {
    10: [['Talon FX', 'TalonFX motor controllers', 'Drive Talon FX', 'Swerve Talon FX', 'Talon FXs']],
    30: [['Pigeon 2.0', 'Pigeon 2', 'Pigeon', 'CTRE Pigeon', 'CTRE Pigeon 2.0', 'IMU', 'Gyro']],
    60: [['CANcoder', 'CANcoders', 'CTRE CANcoder', 'Steer encoder', 'Absolute steer encoder']],
    100: [['CANdle', 'CTRE CANdle', 'CAN LED controller']],
  }),
  q('rev-spark-controllers', 'Name a REV SPARK model in WPILib’s motor controller list, including the original.', ['wpiHardware'], {
    10: [['SPARK MAX', 'REV SPARK MAX', 'MAX']],
    30: [['SPARK Flex', 'REV SPARK Flex', 'Flex']],
    100: [['SPARK', 'Original SPARK', 'REV SPARK', 'Original']],
  }),
  q('ctre-talon-controllers', 'Name a Talon model in WPILib’s motor controller list, including the original.', ['wpiHardware'], {
    10: [['Talon FX', 'FX', 'CTRE Talon FX']],
    30: [['Talon SRX', 'SRX', 'CTRE Talon SRX']],
    85: [['Talon FXS', 'FXS', 'CTRE Talon FXS']],
    100: [['Talon', 'Original Talon', 'Talon motor controller', 'CTRE Talon']],
  }),
  q('rsl-vendors', 'Name one of the two Robot Signal Light vendors listed in the WPILib hardware overview.', ['wpiHardware', 'm2026'], {
    30: [['AndyMark', 'Andy Mark', 'am-3583']],
    100: [['Allen-Bradley', 'Allen Bradley', 'Rockwell Automation', '855PB-B12ME522']],
  }),
  q('double-solenoid-states', 'Name one of WPILib’s three DoubleSolenoid output states.', ['wpiPneumatics'], {
    10: [['Forward', 'kForward', 'Extend']],
    30: [['Reverse', 'kReverse', 'Retract']],
    100: [['Off', 'kOff', 'Neither', 'Deenergized']],
  }),
  q('rebuilt-radio-models', 'Name a robot radio model allowed under the REBUILT rules, including at events in China.', ['m2026', 'wpiHardware'], {
    10: [['Vivid-Hosting VH-109', 'VH-109', '109', 'Vivid Hosting', 'WCP-1538']],
    60: [['OpenMesh OM5P-AC', 'OM5P-AC', 'OM5PAC']],
    100: [['OpenMesh OM5P-AN', 'OM5P-AN', 'OM5PAN']],
  }),
  q('robot-main-battery-chemistry', 'What battery type did REBUILT specify for a robot’s main competition battery?', ['m2026', 'wpiHardware'], {
    100: [['Sealed lead acid', 'SLA', 'Lead acid', 'VRLA', '12V SLA', 'AGM lead acid', 'Non-spillable sealed lead acid']],
  }),
  q('robot-battery-example-brands', 'Name a brand from REBUILT R601’s examples of compliant main robot batteries.', ['m2026'], {
    10: ['Duracell Ultra', 'Interstate Batteries', 'Panasonic'],
    15: [['MK Battery', 'MK', 'ES17-12']],
    30: [['EnerSys', 'NP18-12', 'NP18-12BFR'], 'Battery Mart'],
    60: ['Universal Battery', 'Power Sonic', 'Yuasa'],
    85: ['Sigma', 'Power Patrol'],
    100: [['Werker Battery', 'Werker', 'WKA12-18NB']],
  }),
  q('spark-max-signals', 'Name either interface a SPARK MAX uses to receive drive signals during a match.', ['wpiHardware', 'revSpark'], {
    30: [['CAN', 'CAN bus', 'Controller Area Network']],
    100: [['PWM', 'Pulse width modulation', 'PWM signal']],
  }),
  q('spark-max-motor-types', 'Name one of the two DC motor types a SPARK MAX can control.', ['wpiHardware', 'revSpark'], {
    30: [['Brushless', 'Brushless DC', 'BLDC']],
    100: [['Brushed', 'Brushed DC', 'Brush motor']],
  }),
  q('rio-enabled-modes', 'Name a mode the roboRIO’s Mode LED can show as enabled in WPILib’s status chart.', ['wpiLights'], {
    10: [['Teleoperated', 'Teleop', 'Driver control']],
    30: [['Autonomous', 'Auto']],
    100: [['Test', 'Test mode']],
  }),
  q('rio-amber-power', 'What protection state does the roboRIO’s amber power LED indicate?', ['wpiLights'], {
    100: [['Brownout', 'Brownout protection', 'Brownout mode', 'Low voltage', 'Undervoltage']],
  }),
  q('citrus-electrical-pit-parts', 'Name a part, besides wire, that Citrus Circuits lists in its electrical subteam’s training.', ['citrusSubteams'], {
    10: [['Kraken Motor', 'Kraken', 'Kraken motors', 'Kraken X60', 'Kraken X44']],
    30: [['roboRIO', 'RIO', 'roboRIO 2.0', 'roboRIOs']],
    60: [['Power Distribution Hub', 'PDH', 'REV PDH', 'Power Distribution Hubs']],
    100: [['12 V 18 Ah battery', 'Battery', 'Robot battery', '12V battery', '18Ah battery', '12 volt battery']],
  }),
  q('citrus-shop-machines', 'Name a type of shop machine Citrus Circuits lists for its fabrication subteam.', ['citrusSubteams'], {
    10: [['Mill', 'Mills', 'Milling machine', 'CNC mill', 'Haas mill']],
    60: [['Lathe', 'Lathes', 'CNC lathe', 'Haas lathe']],
    100: [['CNC Router', 'CNC routers', 'Router']],
  }),
  q('wpi-drivetrain-kinematics', 'Name one of the three drivetrains covered by WPILib’s drive kinematics pages.', ['wpiKinematics'], {
    10: [['Swerve', 'Swerve drive', 'SwerveDriveKinematics']],
    30: [['Differential', 'Differential drive', 'Tank drive', 'Tank', 'DifferentialDriveKinematics']],
    100: [['Mecanum', 'Mecanum drive', 'MecanumDriveKinematics']],
  }),
  q('rebuilt-charger-connector', 'What connector family did REBUILT require on a robot battery charger?', ['m2026'], {
    100: [['Anderson SB', 'Anderson', 'Anderson Power Products', 'SB', 'SB50', 'SB 50', 'Anderson SB50']],
  }),
  q('frc-main-breaker', 'What amperage is stamped on the standard main FRC robot circuit breaker?', ['m2026', 'wpiHardware'], {
    100: [['120 A', '120', '120 amps', '120 amperes', 'One hundred twenty amps', 'One hundred twenty']],
  }),
  q('rebuilt-robot-weight', 'What was the REBUILT robot weight cap with bumpers, in pounds?', ['m2026'], {
    100: [['135 lb', '135', '135.0', '135 pounds', '135 lbs', 'One hundred thirty five pounds']],
  }),
  q('orion-mechanisms', 'Name one of the seven major mechanical systems described in Team 1757’s REBUILT robot write-up.', ['wolverines', 'wolverineThread'], {
    10: [['Shooter', 'Flywheel shooter', 'Launcher']],
    15: [['Turret', 'Shooter turret']],
    30: [['Intake', 'Fuel intake']],
    60: [['Drive train', 'Drive', 'Swerve', 'Swerve drive'], ['Climber', 'Climb']],
    85: [['Spindexer', 'Rotating indexer', 'Indexer', 'Spin dexer']],
    100: [['Kicker', 'Shooter kicker', 'Kicker roller', 'Feeder roller']],
  }),
  q('rio-usb-ports', 'Name an onboard USB connector type on the roboRIO shown in WPILib’s Serial Buses guide.', ['wpiSerial'], {
    30: [['USB-A', 'USB type A', 'USB Host', 'Type A']],
    100: [['USB-B', 'USB type B', 'USB client', 'Type B', 'USB device port']],
  }),
]
