export type Category =
  | 'Electronics'
  | 'Sensors'
  | 'Motors & Motion'
  | 'Mechanical'
  | 'Tools'
  | 'Project Kits';

export const CATEGORIES: Category[] = [
  'Project Kits',
  'Electronics',
  'Sensors',
  'Motors & Motion',
  'Mechanical',
  'Tools',
];

export const CATEGORY_BLURB: Record<Category, string> = {
  'Project Kits': 'Everything for a complete build, with a step-by-step guide',
  Electronics: 'Boards, SBCs, component kits, breadboards and wires',
  Sensors: 'Distance, motion, climate, light and soil sensing',
  'Motors & Motion': 'DC motors, servos, steppers, pumps and bearings',
  Mechanical: 'Extrusion, fasteners, gears and filament',
  Tools: 'Measure, solder and inspect with confidence',
};

export type ArtKind =
  | 'board' | 'esp32' | 'sbc' | 'resistors' | 'capacitors' | 'breadboard' | 'jumpers' | 'driver'
  | 'ultrasonic' | 'imu' | 'dht' | 'ir' | 'soil' | 'pressure'
  | 'dcmotor' | 'servo' | 'stepper' | 'bearing' | 'pump'
  | 'extrusion' | 'screws' | 'gear' | 'filament'
  | 'multimeter' | 'solder' | 'calipers'
  | 'robotcar' | 'weather' | 'plant' | 'arm';

export interface KitPart {
  id?: string; // product id when sold separately
  name: string;
  qty: number;
}

export interface BuildStep {
  title: string;
  text: string;
}

export interface KitInfo {
  level: string;
  time: string;
  parts: KitPart[];
  steps: BuildStep[];
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  blurb: string;
  description: string;
  specs: [string, string][];
  art: ArtKind;
  featured?: boolean;
  kit?: KitInfo;
}

export const PRODUCTS: Product[] = [
  // ---------- Project Kits ----------
  {
    id: 'kit-line-robot',
    name: 'Line-Following Robot Kit',
    category: 'Project Kits',
    price: 249,
    blurb: 'A two-wheel robot that follows a black line using IR sensors.',
    description:
      'A complete starter robotics build. Three IR sensors read a black line on the floor, an Arduino-compatible board decides what to do and an L298N driver spins two gear motors to steer the chassis. Great first project for control loops and sensor tuning.',
    specs: [['Level', 'Beginner'], ['Build time', '2-3 hours'], ['Brain', 'Arduino-compatible board'], ['Drive', '2 x DC gear motors + L298N'], ['Power', '2 x 18650 cells (not included)']],
    art: 'robotcar',
    featured: true,
    kit: {
      level: 'Beginner',
      time: '2-3 hours',
      parts: [
        { id: 'e-uno', name: 'Arduino Uno-Compatible Board', qty: 1 },
        { id: 'e-l298n', name: 'L298N Dual Motor Driver', qty: 1 },
        { id: 'm-dc', name: 'DC Gear Motor 6V (with wheel)', qty: 2 },
        { id: 's-ir', name: 'IR Obstacle / Line Sensor Module', qty: 3 },
        { id: 'e-bread', name: 'Breadboard 830 Points', qty: 1 },
        { id: 'e-jump', name: 'Jumper Wires 120 pcs', qty: 1 },
        { name: 'Acrylic chassis plate with caster ball', qty: 1 },
        { name: '2 x 18650 battery holder with switch', qty: 1 },
      ],
      steps: [
        { title: 'Assemble the chassis', text: 'Bolt the two gear motors to the acrylic plate, press the wheels onto the shafts and fit the caster ball at the back.' },
        { title: 'Mount the electronics', text: 'Fix the Arduino-compatible board and the L298N driver on the top plate and place the battery holder underneath.' },
        { title: 'Fit the IR sensors', text: 'Attach the three IR sensors to the front edge, about 5 mm above the floor, spaced left, centre and right.' },
        { title: 'Wire the motors', text: 'Connect each motor to an output terminal of the L298N, then wire the driver inputs to four digital pins on the board.' },
        { title: 'Wire the sensors', text: 'Run 5V and GND from the breadboard rail to all three sensors and connect each signal pin to its own digital input.' },
        { title: 'Connect power', text: 'Connect the battery holder to the driver 12V and GND terminals and share the ground with the board.' },
        { title: 'Upload the sketch', text: 'Upload a simple line-follower sketch: go forward when only the centre sensor sees the line, turn when a side sensor sees it.' },
        { title: 'Tune and test', text: 'Draw a black tape track, adjust sensor height and the motor speed values until the robot follows the curves smoothly.' },
      ],
    },
  },
  {
    id: 'kit-weather',
    name: 'Weather Station Kit',
    category: 'Project Kits',
    price: 219,
    blurb: 'Measure temperature, humidity and pressure and show it on a display.',
    description:
      'Build a desktop weather station around an ESP32. A DHT22 reads temperature and humidity, a BMP280 reads air pressure and a small OLED shows live readings. The ESP32 Wi-Fi lets you send the data to a web page or app later.',
    specs: [['Level', 'Beginner'], ['Build time', '1-2 hours'], ['Brain', 'ESP32 DevKit (Wi-Fi + Bluetooth)'], ['Sensors', 'DHT22, BMP280'], ['Display', '0.96 in OLED, I2C']],
    art: 'weather',
    featured: true,
    kit: {
      level: 'Beginner',
      time: '1-2 hours',
      parts: [
        { id: 'e-esp32', name: 'ESP32 DevKit (30-pin)', qty: 1 },
        { id: 's-dht', name: 'DHT22 Temperature & Humidity Sensor', qty: 1 },
        { id: 's-bmp', name: 'BMP280 Pressure Sensor', qty: 1 },
        { id: 'e-bread', name: 'Breadboard 830 Points', qty: 1 },
        { id: 'e-jump', name: 'Jumper Wires 120 pcs', qty: 1 },
        { name: '0.96 in I2C OLED display', qty: 1 },
        { name: 'Micro-USB cable', qty: 1 },
      ],
      steps: [
        { title: 'Seat the ESP32', text: 'Push the ESP32 DevKit across the centre gap of the breadboard so each pin row has free holes.' },
        { title: 'Power rails', text: 'Wire 3.3V and GND from the ESP32 to the breadboard power rails.' },
        { title: 'Add the I2C devices', text: 'Connect the OLED and the BMP280 to the same SDA and SCL pins (GPIO 21 and 22) and to 3.3V and GND.' },
        { title: 'Add the DHT22', text: 'Connect the DHT22 data pin to GPIO 4 with its supply on 3.3V and GND.' },
        { title: 'Install the libraries', text: 'In the Arduino IDE add the ESP32 board package and the DHT, BMP280 and OLED display libraries.' },
        { title: 'Upload the sketch', text: 'Write a sketch that reads both sensors every two seconds and prints the values to the OLED, then upload it over USB.' },
        { title: 'Calibrate', text: 'Compare the readings with a trusted thermometer and add a small offset in code if needed.' },
      ],
    },
  },
  {
    id: 'kit-plant',
    name: 'Smart Plant Watering Kit',
    category: 'Project Kits',
    price: 179,
    blurb: 'Soil sensors trigger a pump to water your plant automatically.',
    description:
      'An automatic watering system for a pot plant. Two soil moisture probes check how dry the soil is and the board switches a small submersible pump through a relay whenever the soil needs water.',
    specs: [['Level', 'Beginner'], ['Build time', '1-2 hours'], ['Brain', 'Arduino-compatible board'], ['Sensing', '2 x soil moisture probes'], ['Pump', '5V mini submersible pump + relay']],
    art: 'plant',
    featured: true,
    kit: {
      level: 'Beginner',
      time: '1-2 hours',
      parts: [
        { id: 'e-uno', name: 'Arduino Uno-Compatible Board', qty: 1 },
        { id: 's-soil', name: 'Soil Moisture Sensor', qty: 2 },
        { id: 'm-pump', name: 'Mini Submersible Water Pump 5V', qty: 1 },
        { id: 'e-jump', name: 'Jumper Wires 120 pcs', qty: 1 },
        { name: '5V single-channel relay module', qty: 1 },
        { name: '1 m silicone tube', qty: 1 },
        { name: '5V 2A USB power adapter', qty: 1 },
      ],
      steps: [
        { title: 'Plan the layout', text: 'Place a water bottle or tank beside the pot and keep all electronics well away from water.' },
        { title: 'Wire the sensors', text: 'Connect both soil sensors to 5V, GND and two analog inputs (A0 and A1) of the board.' },
        { title: 'Wire the relay', text: 'Connect the relay signal pin to a digital pin and its supply pins to 5V and GND.' },
        { title: 'Switch the pump', text: 'Route the pump positive wire through the relay contacts so the relay can switch the pump on and off.' },
        { title: 'Fit the tube', text: 'Put the pump in the tank, attach the silicone tube and point its end at the soil.' },
        { title: 'Set the threshold', text: 'Read the sensor values in dry and wet soil, then set a threshold in your code between the two numbers.' },
        { title: 'Test and tune', text: 'Run the sketch and let the pump water for a few seconds at a time, with a delay so the water can soak in.' },
      ],
    },
  },
  {
    id: 'kit-arm',
    name: 'Robotic Arm Starter Kit',
    category: 'Project Kits',
    price: 299,
    blurb: 'A 4-servo desktop arm you can program and control.',
    description:
      'A four-joint desktop robotic arm: base, shoulder, elbow and gripper, each driven by a metal-gear servo. Control it from sketches or add potentiometers for manual control, and learn the basics of kinematics along the way.',
    specs: [['Level', 'Intermediate'], ['Build time', '3-4 hours'], ['Joints', '4 (base, shoulder, elbow, gripper)'], ['Servos', '4 x MG90S metal gear'], ['Power', '5V 3A supply included']],
    art: 'arm',
    featured: true,
    kit: {
      level: 'Intermediate',
      time: '3-4 hours',
      parts: [
        { id: 'e-uno', name: 'Arduino Uno-Compatible Board', qty: 1 },
        { id: 'm-servo', name: 'MG90S Metal Gear Servo', qty: 4 },
        { id: 'x-screws', name: 'M3 Screws & Nuts Kit 300 pcs', qty: 1 },
        { id: 'e-jump', name: 'Jumper Wires 120 pcs', qty: 1 },
        { name: 'Laser-cut acrylic arm frame set', qty: 1 },
        { name: 'Servo power breakout board', qty: 1 },
        { name: '5V 3A power supply', qty: 1 },
      ],
      steps: [
        { title: 'Centre the servos', text: 'Power each servo and send it to 90 degrees so every joint starts in its middle position.' },
        { title: 'Build the base', text: 'Fix the first servo in the base plate and mount the rotating turntable on its horn.' },
        { title: 'Add the shoulder', text: 'Attach the second servo to the turntable with M3 screws and fit the lower arm link.' },
        { title: 'Add the elbow', text: 'Mount the third servo at the end of the lower link and attach the upper arm link.' },
        { title: 'Fit the gripper', text: 'Assemble the gripper jaws on the fourth servo and fix the unit at the end of the arm.' },
        { title: 'Wire the servos', text: 'Plug the four servos into the power breakout board and connect the signal wires to four PWM pins.' },
        { title: 'Power it correctly', text: 'Use the separate 5V 3A supply for the servos and join its ground with the board ground.' },
        { title: 'Program the moves', text: 'Use the Servo library to move each joint, save a few poses and play them back in a loop.' },
      ],
    },
  },

  // ---------- Electronics ----------
  {
    id: 'e-uno',
    name: 'Arduino Uno-Compatible Board',
    category: 'Electronics',
    price: 59,
    blurb: 'ATmega328P board, fully compatible with the Arduino IDE.',
    description: 'The classic learning board for electronics and coding projects. Works with the Arduino IDE and thousands of shields and tutorials.',
    specs: [['Microcontroller', 'ATmega328P, 16 MHz'], ['Digital I/O', '14 (6 PWM)'], ['Analog inputs', '6'], ['Operating voltage', '5V'], ['USB', 'Type-B']],
    art: 'board',
    featured: true,
  },
  {
    id: 'e-esp32',
    name: 'ESP32 DevKit (30-pin)',
    category: 'Electronics',
    price: 49,
    blurb: 'Dual-core Wi-Fi and Bluetooth microcontroller board.',
    description: 'A powerful and affordable board for connected projects: IoT sensors, web servers, Bluetooth devices and more.',
    specs: [['CPU', 'Dual-core 240 MHz'], ['Wireless', 'Wi-Fi + Bluetooth 4.2'], ['Flash', '4 MB'], ['GPIO', '25 usable'], ['Logic level', '3.3V']],
    art: 'esp32',
    featured: true,
  },
  {
    id: 'e-sbc',
    name: 'Raspberry Pi-Style SBC 4GB',
    category: 'Electronics',
    price: 289,
    blurb: 'Quad-core single-board computer with 4 GB RAM.',
    description: 'A pocket-sized Linux computer for servers, vision projects, retro gaming and robotics control. Raspberry Pi-style layout with a 40-pin header.',
    specs: [['CPU', 'Quad-core 64-bit, 1.8 GHz'], ['RAM', '4 GB'], ['Ports', '2 x USB 3.0, 2 x USB 2.0, Gigabit Ethernet'], ['Video', '2 x micro-HDMI'], ['GPIO', '40-pin header']],
    art: 'sbc',
    featured: true,
  },
  {
    id: 'e-res',
    name: 'Resistor Kit 600 pcs',
    category: 'Electronics',
    price: 35,
    blurb: '30 common values, 1/4 W, 1% metal film.',
    description: 'A well-organised assortment of 20 resistors for each of 30 popular values from 10 ohm to 1 Mohm, supplied in a labelled box.',
    specs: [['Quantity', '600 (30 values x 20)'], ['Power rating', '1/4 W'], ['Tolerance', '1%'], ['Type', 'Metal film, through-hole']],
    art: 'resistors',
  },
  {
    id: 'e-cap',
    name: 'Capacitor Kit 300 pcs',
    category: 'Electronics',
    price: 39,
    blurb: 'Ceramic and electrolytic capacitor assortment.',
    description: 'A mixed assortment of ceramic and electrolytic capacitors covering the values you use most in power filtering, timing and decoupling.',
    specs: [['Quantity', '300 pcs'], ['Types', 'Ceramic + electrolytic'], ['Range', '10 pF to 1000 uF'], ['Voltage', '16V to 50V']],
    art: 'capacitors',
  },
  {
    id: 'e-bread',
    name: 'Breadboard 830 Points',
    category: 'Electronics',
    price: 19,
    blurb: 'Full-size solderless breadboard with power rails.',
    description: 'Prototype circuits without soldering. Adhesive backing and interlocking sides let you join several boards.',
    specs: [['Tie points', '830'], ['Size', '165 x 55 x 10 mm'], ['Power rails', '4'], ['Wire gauge', '20-29 AWG']],
    art: 'breadboard',
  },
  {
    id: 'e-jump',
    name: 'Jumper Wires 120 pcs',
    category: 'Electronics',
    price: 22,
    blurb: 'Male-male, male-female and female-female, 20 cm.',
    description: 'A colourful bundle of ribbon jumper wires for breadboards, sensors and development boards.',
    specs: [['Quantity', '120 (40 of each type)'], ['Length', '20 cm'], ['Types', 'M-M, M-F, F-F'], ['Pitch', '2.54 mm']],
    art: 'jumpers',
  },
  {
    id: 'e-l298n',
    name: 'L298N Dual Motor Driver',
    category: 'Electronics',
    price: 19,
    blurb: 'Drives two DC motors or one stepper up to 2 A each.',
    description: 'A popular dual H-bridge driver module with an onboard 5V regulator. Ideal for robot cars and small motorised projects.',
    specs: [['Channels', '2'], ['Motor voltage', '5V - 35V'], ['Current', '2 A per channel'], ['Logic', '5V, PWM speed control']],
    art: 'driver',
  },

  // ---------- Sensors ----------
  {
    id: 's-ultra',
    name: 'HC-SR04 Ultrasonic Sensor',
    category: 'Sensors',
    price: 14,
    blurb: 'Measures distance from 2 cm to 400 cm.',
    description: 'Sends a burst of ultrasound and times the echo to measure distance. A staple of obstacle-avoiding robots.',
    specs: [['Range', '2 - 400 cm'], ['Accuracy', '3 mm'], ['Supply', '5V, 15 mA'], ['Interface', 'Trig / Echo']],
    art: 'ultrasonic',
    featured: true,
  },
  {
    id: 's-imu',
    name: 'MPU-6050 IMU (6-axis)',
    category: 'Sensors',
    price: 25,
    blurb: '3-axis gyroscope and 3-axis accelerometer.',
    description: 'Measure tilt, rotation and motion for balancing robots, drones and gesture controls.',
    specs: [['Axes', '3 gyro + 3 accel'], ['Gyro range', '+/-250 to 2000 deg/s'], ['Accel range', '+/-2g to 16g'], ['Interface', 'I2C'], ['Supply', '3.3V - 5V']],
    art: 'imu',
  },
  {
    id: 's-dht',
    name: 'DHT22 Temperature & Humidity Sensor',
    category: 'Sensors',
    price: 29,
    blurb: 'Digital sensor, -40 to 80 C and 0-100% RH.',
    description: 'A higher-accuracy digital temperature and humidity sensor for weather stations and climate monitors.',
    specs: [['Temperature', '-40 to 80 C (+/-0.5 C)'], ['Humidity', '0 - 100% RH (+/-2%)'], ['Supply', '3.3V - 5.5V'], ['Interface', 'Single-wire digital']],
    art: 'dht',
  },
  {
    id: 's-ir',
    name: 'IR Obstacle / Line Sensor Module',
    category: 'Sensors',
    price: 9,
    blurb: 'Infrared reflective sensor with adjustable sensitivity.',
    description: 'Detects obstacles or a dark line on a light surface. A digital output with an onboard potentiometer to set the threshold.',
    specs: [['Detection range', '2 - 30 cm (adjustable)'], ['Supply', '3.3V - 5V'], ['Output', 'Digital, active low'], ['Indicator', 'Onboard LED']],
    art: 'ir',
  },
  {
    id: 's-soil',
    name: 'Soil Moisture Sensor',
    category: 'Sensors',
    price: 12,
    blurb: 'Capacitive probe with analog output.',
    description: 'A corrosion-resistant capacitive probe that reads how wet the soil is, for plant monitors and irrigation projects.',
    specs: [['Type', 'Capacitive'], ['Supply', '3.3V - 5.5V'], ['Output', 'Analog 0 - 3V'], ['Length', '98 mm']],
    art: 'soil',
  },
  {
    id: 's-bmp',
    name: 'BMP280 Pressure Sensor',
    category: 'Sensors',
    price: 18,
    blurb: 'Barometric pressure and temperature over I2C.',
    description: 'A small, accurate barometric pressure sensor that also measures temperature. Perfect for weather stations and altitude estimates.',
    specs: [['Pressure range', '300 - 1100 hPa'], ['Accuracy', '+/-1 hPa'], ['Interface', 'I2C / SPI'], ['Supply', '1.8V - 3.6V (module has regulator)']],
    art: 'pressure',
  },

  // ---------- Motors & Motion ----------
  {
    id: 'm-dc',
    name: 'DC Gear Motor 6V (with wheel)',
    category: 'Motors & Motion',
    price: 18,
    blurb: 'Yellow TT gear motor, 1:48 ratio, with rubber wheel.',
    description: 'A low-cost gear motor for robot chassis. Dual shaft and a rubber tyre wheel for good grip.',
    specs: [['Voltage', '3V - 6V'], ['Gear ratio', '1:48'], ['No-load speed', '~200 rpm at 6V'], ['Wheel diameter', '65 mm']],
    art: 'dcmotor',
  },
  {
    id: 'm-servo',
    name: 'MG90S Metal Gear Servo',
    category: 'Motors & Motion',
    price: 22,
    blurb: 'Micro servo with metal gears, 180 degree rotation.',
    description: 'Small and strong with metal gears for more durability than a plastic-gear servo. Includes horns and screws.',
    specs: [['Torque', '2.2 kg-cm at 6V'], ['Rotation', '180 degrees'], ['Voltage', '4.8V - 6V'], ['Weight', '13.4 g']],
    art: 'servo',
    featured: true,
  },
  {
    id: 'm-stepper',
    name: 'NEMA 17 Stepper + A4988 Driver',
    category: 'Motors & Motion',
    price: 79,
    blurb: '1.8 degree stepper motor with a matching driver board.',
    description: 'A precise bipolar stepper for CNC machines, 3D printers and positioning stages, supplied with an A4988 driver and heatsink.',
    specs: [['Step angle', '1.8 degrees (200 steps/rev)'], ['Holding torque', '4.4 kg-cm'], ['Rated current', '1.5 A per phase'], ['Driver', 'A4988, up to 16x microstepping']],
    art: 'stepper',
    featured: true,
  },
  {
    id: 'm-bearing',
    name: '608ZZ Bearings (10 pcs)',
    category: 'Motors & Motion',
    price: 24,
    blurb: 'Shielded miniature ball bearings, 8 x 22 x 7 mm.',
    description: 'The standard skateboard-size bearing, used in 3D printers, rollers and pulleys.',
    specs: [['Quantity', '10'], ['Size', '8 x 22 x 7 mm'], ['Type', 'Deep groove, double shielded'], ['Material', 'Chrome steel']],
    art: 'bearing',
  },
  {
    id: 'm-pump',
    name: 'Mini Submersible Water Pump 5V',
    category: 'Motors & Motion',
    price: 21,
    blurb: 'Quiet small pump for irrigation and cooling projects.',
    description: 'A compact submersible pump for plant watering, fountains and water cooling experiments.',
    specs: [['Voltage', '3V - 6V'], ['Flow', '80 - 120 L/h'], ['Max lift', '1.1 m'], ['Outlet', '7.5 mm']],
    art: 'pump',
  },

  // ---------- Mechanical ----------
  {
    id: 'x-extrusion',
    name: 'Aluminum Extrusion 2020 (500 mm)',
    category: 'Mechanical',
    price: 38,
    blurb: 'T-slot profile, 20 x 20 mm, anodised silver.',
    description: 'The building block of 3D printers, frames and workstations. Uses standard M4 T-nuts.',
    specs: [['Profile', '2020 V-slot'], ['Length', '500 mm'], ['Finish', 'Anodised silver'], ['Material', '6063-T5 aluminium']],
    art: 'extrusion',
  },
  {
    id: 'x-screws',
    name: 'M3 Screws & Nuts Kit 300 pcs',
    category: 'Mechanical',
    price: 42,
    blurb: 'Hex socket screws, nuts and washers in a box.',
    description: 'A well-stocked box of M3 fasteners in common lengths for robotics and 3D printer builds.',
    specs: [['Quantity', '300 pcs'], ['Lengths', '6, 8, 10, 12, 16, 20 mm'], ['Material', 'Stainless / carbon steel'], ['Head', 'Hex socket']],
    art: 'screws',
  },
  {
    id: 'x-gears',
    name: 'Spur Gear Set (8 gears)',
    category: 'Mechanical',
    price: 32,
    blurb: 'Brass and nylon gears in assorted sizes.',
    description: 'A set of 8 spur gears from 10 to 60 teeth to build gear trains and learn gear ratios.',
    specs: [['Quantity', '8'], ['Module', '0.5 / 1.0'], ['Teeth', '10 - 60'], ['Bore', '3 - 6 mm']],
    art: 'gear',
  },
  {
    id: 'x-pla',
    name: 'PLA Filament 1.75 mm, 1 kg',
    category: 'Mechanical',
    price: 75,
    blurb: 'Easy-to-print PLA in navy blue.',
    description: 'Dimensionally stable PLA filament for FDM 3D printers. Low warping and great detail.',
    specs: [['Diameter', '1.75 mm +/-0.03'], ['Weight', '1 kg spool'], ['Nozzle temp', '190 - 220 C'], ['Colour', 'Navy blue']],
    art: 'filament',
    featured: true,
  },

  // ---------- Tools ----------
  {
    id: 't-multi',
    name: 'Digital Multimeter',
    category: 'Tools',
    price: 89,
    blurb: 'Auto-ranging, with continuity buzzer and backlight.',
    description: 'Measure voltage, current, resistance, continuity and diodes. Backlit display and a tough rubber holster.',
    specs: [['DC voltage', 'up to 600V'], ['Current', 'up to 10 A'], ['Display', '6000 counts'], ['Extras', 'Continuity, diode, capacitance']],
    art: 'multimeter',
    featured: true,
  },
  {
    id: 't-solder',
    name: 'Soldering Iron Kit',
    category: 'Tools',
    price: 119,
    blurb: '60 W adjustable-temperature iron with stand and solder.',
    description: 'Everything to start soldering: temperature-adjustable iron, stand, spare tips, solder wire and a desoldering pump.',
    specs: [['Power', '60 W'], ['Temperature', '200 - 450 C'], ['Includes', 'Stand, 5 tips, solder, pump'], ['Heat-up', '~20 seconds']],
    art: 'solder',
  },
  {
    id: 't-caliper',
    name: 'Digital Calipers 150 mm',
    category: 'Tools',
    price: 69,
    blurb: 'Stainless steel, 0.01 mm resolution, mm/inch.',
    description: 'Measure outside, inside, depth and step dimensions precisely. Comes in a protective case.',
    specs: [['Range', '0 - 150 mm'], ['Resolution', '0.01 mm'], ['Accuracy', '+/-0.03 mm'], ['Material', 'Stainless steel']],
    art: 'calipers',
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const kitsUsing = (id: string) =>
  PRODUCTS.filter((p) => p.kit && p.kit.parts.some((k) => k.id === id));

export const CONTACT = {
  email: 'zidansharif26@gmail.com',
  phone: '+971 55 733 4583',
  whatsapp: '971557334583',
  appUrl: 'https://zidansharif.github.io/wecode-site/',
};

export const formatPrice = (n: number) =>
  'AED ' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
