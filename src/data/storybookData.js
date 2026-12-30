/**
 * 4 Museum-Quality Interactive Illustrated Magazine Spreads
 * with exact hotspot coordinates mapped to public/images/spread-*.jpg.
 */
export const STORYBOOK_SPREADS = [
  {
    id: 1,
    image: '/images/spread-1-wonder.jpg',
    tag: 'Spread 01 · Spark of Wonder',
    title: 'Everyday Questions Launch Big Science',
    narration:
      'Every invention begins with a simple observation. Click the glowing pins across the spread to uncover how a paper plane, a butterfly, a sour lemon, and gears connect straight to space satellites!',
    hotspots: [
      { id: 'plane', x: 14, y: 76, label: 'Paper Plane', fact: 'Folding wings slightly changes lift & drag — your first aerodynamics lab!' },
      { id: 'butterfly', x: 24, y: 49, label: 'Butterfly Glide', fact: 'Watching nature (biomimicry) inspired gliders and micro-drones.' },
      { id: 'sat', x: 38, y: 24, label: 'Solar Satellite', fact: 'Light wings + solar panels + physics orbit high above Earth.' },
      { id: 'beaker', x: 63, y: 44, label: 'Golden Beaker', fact: 'Mixing everyday liquids reveals invisible chemical reactions.' },
      { id: 'lemon', x: 76, y: 24, label: 'Sour Lemon', fact: 'Citric acid gives citrus fruits their tangy taste!' },
      { id: 'bulb', x: 88, y: 38, label: 'Electric Glow', fact: 'Electric current turns a tiny filament white-hot in an instant.' },
      { id: 'gears', x: 75, y: 54, label: 'Clock Gears', fact: 'Toothed wheels pass steady motion so every second ticks evenly.' },
      { id: 'leaf', x: 66, y: 72, label: 'Leaf Droplets', fact: 'Living plants pull water silently upward without any pump.' },
      { id: 'scope', x: 82, y: 75, label: 'Telescope', fact: 'Curved glass lenses bend light to bring distant skies close.' },
    ],
  },
  {
    id: 2,
    image: '/images/spread-2-chemistry-life.jpg',
    tag: 'Spread 02 · Chemistry & Life',
    title: 'Kitchen Indicators & Plant Plumbing',
    narration:
      'Science hides in your kitchen and garden! Tap the glowing pins on the turmeric beaker and the mango sapling to explore natural indicators and how water climbs tall trees.',
    hotspots: [
      { id: 'rod', x: 18, y: 28, label: 'Glass Stirrer', fact: 'Stirring spreads ions evenly so reactions happen much faster.' },
      { id: 'strip', x: 30, y: 50, label: 'Turmeric (Haldi) Strip', fact: 'Flips from yellow to reddish-brown when it touches a base like soap!' },
      { id: 'bubbles', x: 16, y: 78, label: 'Soap Bubbles', fact: 'Soapy water feels slippery and acts as a common household base.' },
      { id: 'wedges', x: 39, y: 75, label: 'Lemon Wedges', fact: 'Mild acid keeps turmeric yellow — reversing soap colour shifts!' },
      { id: 'roots', x: 73, y: 82, label: 'Absorbing Roots', fact: 'Root hairs drink groundwater and minerals straight from the soil.' },
      { id: 'xylem', x: 73, y: 52, label: 'Water Vessels', fact: 'Tiny tube-like tissues pull water steadily up the stem.' },
      { id: 'leaves', x: 76, y: 24, label: 'Sunlit Leaves', fact: 'Leaves catch light to make food and release vapour, pulling more water up.' },
    ],
  },
  {
    id: 3,
    image: '/images/spread-3-time-optics.jpg',
    tag: 'Spread 03 · Tools Evolve Knowledge',
    title: 'Measuring Time & Seeing the Unseen',
    narration:
      'Better tools unlock sharper evidence! Tap each discovery along the golden ribbon — from Jantar Mantar sundials to atomic GPS and deep-space telescopes.',
    hotspots: [
      { id: 'sundial', x: 15, y: 81, label: 'Jantar Mantar Sundial', fact: 'Tracked the Sun’s shadow accurately centuries before batteries existed.' },
      { id: 'waterclock', x: 22, y: 45, label: 'Water Clock (Ghatika)', fact: 'Steady dripping drops measured time even at night or in cloudy weather.' },
      { id: 'pendulum', x: 36, y: 46, label: 'Pendulum Clock', fact: 'Swinging weights brought precision down to seconds per day!' },
      { id: 'gps', x: 38, y: 19, label: 'GPS Atomic Satellite', fact: 'Atomic ticks in orbit keep maps synced to millionths of a second.' },
      { id: 'cells', x: 61, y: 49, label: 'Plant Cells', fact: 'Microscopes proved every leaf is built from tiny emerald rooms.' },
      { id: 'microscope', x: 76, y: 71, label: 'Optical Microscope', fact: 'Glass lenses magnify invisible microbes and living tissues.' },
      { id: 'webb', x: 83, y: 28, label: 'Space Telescope', fact: 'Golden orbital mirrors capture crisp images of early galaxies.' },
    ],
  },
  {
    id: 4,
    image: '/images/spread-4-future.jpg',
    tag: 'Spread 04 · Planet & Tomorrow',
    title: 'Protecting Earth & Exploring Beyond',
    narration:
      'Every Grade 7 science concept powers real future innovations. Tap the eco-village, weather satellite, lunar lander, and robotic arm to see how!',
    hotspots: [
      { id: 'wind', x: 10, y: 30, label: 'Wind Turbine', fact: 'Moving air spins blades cleanly to generate smoke-free electricity.' },
      { id: 'solar', x: 18, y: 42, label: 'Rooftop Solar', fact: 'Sunlight turns directly into clean electric current for homes & schools.' },
      { id: 'drip', x: 26, y: 70, label: 'Drip Garden', fact: 'Targets water straight at plant roots to slash evaporation waste.' },
      { id: 'weather', x: 56, y: 26, label: 'Weather Satellite', fact: 'Tracks storms & heatwaves early to warn coastal towns in time.' },
      { id: 'lander', x: 73, y: 48, label: 'Lunar Lander (ISRO)', fact: 'Uses light, motion, heat shields & circuits to explore the Moon!' },
      { id: 'arm', x: 90, y: 58, label: 'Smart Robotic Arm', fact: 'Sensors + motors help engineers farm gently and explore safely.' },
    ],
  },
];
