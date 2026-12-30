export const TURMERIC_SAMPLES = [
  {
    id: 'lemon',
    name: 'Lemon Juice',
    hint: 'Tastes sour',
    category: 'acid',
    resultColor: '#F5C518',
    resultLabel: 'Stays bright yellow',
    explanation: 'Lemon juice contains citric acid. Natural turmeric stays yellow in acidic solutions.',
  },
  {
    id: 'soap',
    name: 'Soap Water',
    hint: 'Feels slippery',
    category: 'base',
    resultColor: '#9E3223',
    resultLabel: 'Turns reddish-brown!',
    explanation: 'Soap water is basic (alkaline). Turmeric reacts with bases and shifts from yellow to reddish-brown.',
  },
  {
    id: 'baking-soda',
    name: 'Baking Soda Solution',
    hint: 'Tastes mildly bitter',
    category: 'base',
    resultColor: '#A83B28',
    resultLabel: 'Turns reddish-brown!',
    explanation: 'Baking soda dissolved in water is basic, just like soap — confirming turmeric detects bases.',
  },
  {
    id: 'salt-water',
    name: 'Plain Salt Water',
    hint: 'Neither sour nor soapy',
    category: 'neutral',
    resultColor: '#F3C81C',
    resultLabel: 'Stays bright yellow',
    explanation: 'Common salt water is neutral. With no base present, turmeric keeps its original golden-yellow colour.',
  },
];

export const TORCH_SCENARIOS = [
  {
    id: 'open-switch',
    title: 'Case 1: Silent Corridor Torch',
    clue: 'A student clicked the torch quickly and saw nothing glow. Look carefully at every part before changing anything!',
    initial: { switchClosed: false, wireConnected: true, cellCorrect: true, bulbOk: true },
    faultPart: 'switchClosed',
    successNote: 'Closing the switch completed the conductive path so electric current could flow smoothly from cell to bulb!',
  },
  {
    id: 'loose-wire',
    title: 'Case 2: Backpack Bump',
    clue: 'The switch is ON, yet the bulb stays dark after the torch fell inside a school bag.',
    initial: { switchClosed: true, wireConnected: false, cellCorrect: true, bulbOk: true },
    faultPart: 'wireConnected',
    successNote: 'Reconnecting the broken wire closed the gap in the circuit. Even one tiny air gap breaks current flow!',
  },
  {
    id: 'reversed-cell',
    title: 'Case 3: Fresh Cells, Still Dark',
    clue: 'Fresh batteries were loaded in a hurry, and the switch is closed — why might an LED-style torch stay dark?',
    initial: { switchClosed: true, wireConnected: true, cellCorrect: false, bulbOk: true },
    faultPart: 'cellCorrect',
    successNote: 'Flipping the reversed cell matched positive-to-negative polarity so the LED torch lit up immediately!',
  },
];

export const CUP_MATERIALS = [
  { id: 'steel', label: 'Thin Steel Cup', kBase: 0.085, color: '#647580' },
  { id: 'ceramic', label: 'Ceramic Mug', kBase: 0.055, color: '#D9911E' },
  { id: 'insulated', label: 'Insulated Flask', kBase: 0.022, color: '#2E9B70' },
];
