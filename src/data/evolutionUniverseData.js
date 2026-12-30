/**
 * Data model for "The Science Evolution Universe" — a non-linear interactive web
 * showing how curiosity, investigation, experiments, discoveries, modern innovations,
 * and future possibilities connect through cross-links and feedback loops.
 */

export const UNIVERSE_CENTER = {
  id: 'center',
  x: 360,
  y: 250,
  title: 'The Ever-Evolving',
  subtitle: 'World of Science',
  description:
    'Science does NOT march along one straight line. Every discovery triggers fresh questions, better tools, unexpected experiments, and feedback loops that reshape what humanity knows.',
};

export const UNIVERSE_NODES = [
  {
    id: 'curiosity',
    label: 'Curiosity',
    shortTag: 'Spark',
    color: '#2A7F4F',
    softBg: '#EAF6EF',
    x: 360,
    y: 66,
    summary:
      'Every scientific breakthrough starts with noticing something ordinary — a drifting butterfly, a sour lemon, or a shadow moving across a courtyard — and asking “Why?”.',
    loopNote: 'Curiosity feeds Investigation, and Future tech sends brand-new questions right back here!',
    activityType: 'question-flip',
    activityTitle: 'Turn Wonder into a Testable Question',
    activityPrompt: 'Which question can a Grade 7 student actually TEST with a fair experiment?',
    options: [
      {
        id: 'opinion',
        label: '“Are paper planes prettier than real birds?”',
        correct: false,
        feedback: '“Prettier” is a personal opinion — science needs something measurable!',
      },
      {
        id: 'testable',
        label: '“Does folding a paper plane’s wings wider make it glide farther?”',
        correct: true,
        feedback: 'Yes! You can measure glide distance while keeping launch force equal — pure testable science!',
      },
      {
        id: 'vague',
        label: '“Why is flying cool?”',
        correct: false,
        feedback: 'Fun thought, yet too broad to measure. Narrow it to one change you can observe!',
      },
    ],
  },
  {
    id: 'investigation',
    label: 'Investigation',
    shortTag: 'Observe & Plan',
    color: '#176B87',
    softBg: '#E7F3F7',
    x: 565,
    y: 158,
    summary:
      'Curiosity turns into science when we observe carefully, gather clues, control variables, and plan a fair test instead of jumping straight to guesses.',
    loopNote: 'Surprising discoveries often loop right back here so scientists observe even closer.',
    activityType: 'fair-test-fix',
    activityTitle: 'Spot the Fair-Test Setup',
    activityPrompt: 'Riya wants to test if sunlight helps mung beans sprout. Pick the ONLY fair setup:',
    options: [
      {
        id: 'unfair-1',
        label: 'Cup A: sunlight + wet cotton · Cup B: dark cupboard + dry cotton',
        correct: false,
        feedback: 'Two variables changed (light AND water) — you wouldn’t know which caused the difference!',
      },
      {
        id: 'fair',
        label: 'Cup A: sunlight + wet cotton · Cup B: dark cupboard + same wet cotton',
        correct: true,
        feedback: 'Fair test locked in! Only light changes while water, cotton, and seeds stay identical.',
      },
      {
        id: 'unfair-2',
        label: 'Cup A: 10 beans in warmth · Cup B: 2 beans in the fridge',
        correct: false,
        feedback: 'Seed count AND temperature both shifted — keep everything except light constant!',
      },
    ],
  },
  {
    id: 'experiments',
    label: 'Experiments',
    shortTag: 'Test & Evidence',
    color: '#D9911E',
    softBg: '#FEF6E4',
    x: 565,
    y: 342,
    summary:
      'Hands-on testing puts ideas on trial. Sometimes experiments confirm our guess — and sometimes an unexpected surprise opens a brand-new branch of science!',
    loopNote: 'Modern tools enable sharper experiments, while “accidents” spark fresh Curiosity!',
    activityType: 'mini-drop',
    activityTitle: 'Live Haldi Indicator Test',
    activityPrompt: 'Tap each liquid to drop it onto yellow turmeric paper and discover which one triggers a reaction:',
    samples: [
      { id: 'lemon', label: 'Lemon Juice', color: '#F5C518', result: 'Stays yellow (acidic)', tag: 'No shift' },
      { id: 'salt', label: 'Salt Water', color: '#F2C928', result: 'Stays yellow (neutral)', tag: 'No shift' },
      { id: 'soap', label: 'Soap Water', color: '#9E3223', result: 'Turns reddish-brown! (basic)', tag: 'Reaction!' },
    ],
  },
  {
    id: 'discoveries',
    label: 'Discoveries',
    shortTag: 'New Ideas',
    color: '#1E5B37',
    softBg: '#EBF6EE',
    x: 360,
    y: 434,
    summary:
      'When repeated evidence points to a clear pattern, humanity updates its picture of nature — from Jantar Mantar skies to cells, electricity, and gravity.',
    loopNote: 'Old ideas are never “final”: fresh evidence revises discoveries and sparks new investigations.',
    activityType: 'then-now',
    activityTitle: 'Flip “Then → Now” Knowledge Shifts',
    activityPrompt: 'Explore how stronger evidence transformed what people believed:',
    shifts: [
      {
        id: 'sky',
        then: '“The Sun circles a still Earth.”',
        now: 'Earth rotates daily & orbits the Sun.',
        evidence: 'Telescopes (Galileo), star parallax & space probes.',
      },
      {
        id: 'cells',
        then: '“Leaves & wood are solid single blocks.”',
        now: 'All living things are built from tiny cells.',
        evidence: 'Curved-lens microscopes (Robert Hooke & Leeuwenhoek).',
      },
      {
        id: 'time',
        then: '“Time can only be guessed by sunlight.”',
        now: 'Atomic vibrations keep GPS time anywhere.',
        evidence: 'Pendulum physics → quartz & atomic spectroscopy.',
      },
    ],
  },
  {
    id: 'innovations',
    label: 'Modern Innovations',
    shortTag: 'Build & Apply',
    color: '#3E57A6',
    softBg: '#EEF2FC',
    x: 155,
    y: 342,
    summary:
      'Engineers weave discoveries from multiple branches into tools that help everyday life — solar panels, LED lamps, microscopes, clean water filters, and vaccines.',
    loopNote: 'Better tools loop back into Experiments — letting us measure faster and smaller than ever!',
    activityType: 'match-innovation',
    activityTitle: 'Connect Discovery → Innovation',
    activityPrompt: 'Pick the real-world invention unlocked by curved glass lenses bending light:',
    options: [
      {
        id: 'wheel',
        label: 'Stone bullock-cart wheels',
        correct: false,
        feedback: 'Wheels use friction and rotational mechanics, not curved light optics.',
      },
      {
        id: 'optics',
        label: 'Microscopes, eyeglasses & space telescopes',
        correct: true,
        feedback: 'Spot on! One optical discovery unlocked sharper vision, medicine, AND deep-space astronomy!',
      },
      {
        id: 'drum',
        label: 'Clay water pots',
        correct: false,
        feedback: 'Clay pots rely on evaporative cooling and materials — not light refraction.',
      },
    ],
  },
  {
    id: 'future',
    label: 'Future Possibilities',
    shortTag: 'What’s Next?',
    color: '#B84A62',
    softBg: '#FDEFF2',
    x: 155,
    y: 158,
    summary:
      'Today’s breakthroughs open wide-open frontiers — AI climate models, Chandrayaan lunar science, robotics, green chemistry, and bio-medicine — full of unsolved puzzles!',
    loopNote: 'FEEDBACK LOOP: Every future breakthrough immediately loops back into fresh Curiosity!',
    activityType: 'future-loop',
    activityTitle: 'Spark the Next Question (Feedback Loop)',
    activityPrompt: 'Pick a frontier to see the brand-new question it sends straight back to Curiosity:',
    frontiers: [
      {
        id: 'isro',
        label: 'Lunar South Pole (ISRO)',
        question: '“Could frozen water near the Moon’s poles supply future explorers?”',
        loopsTo: 'Curiosity',
      },
      {
        id: 'ai-agri',
        label: 'AI + Crop Sensors',
        question: '“How early can a smart camera detect leaf drought before yellowing?”',
        loopsTo: 'Curiosity',
      },
      {
        id: 'biotech',
        label: 'Plastic-Eating Microbes',
        question: '“Can harmless bacteria safely turn ocean plastic back into clean soil?”',
        loopsTo: 'Curiosity',
      },
    ],
  },
];

/**
 * Non-linear connections including curved feedback loops!
 * type: 'spoke' | 'flow' | 'feedback' | 'cross'
 */
export const UNIVERSE_LINKS = [
  // Center spokes (two-way hub)
  { id: 'c-cur', from: 'center', to: 'curiosity', type: 'spoke', curve: 0, label: '' },
  { id: 'c-inv', from: 'center', to: 'investigation', type: 'spoke', curve: 0, label: '' },
  { id: 'c-exp', from: 'center', to: 'experiments', type: 'spoke', curve: 0, label: '' },
  { id: 'c-dis', from: 'center', to: 'discoveries', type: 'spoke', curve: 0, label: '' },
  { id: 'c-inn', from: 'center', to: 'innovations', type: 'spoke', curve: 0, label: '' },
  { id: 'c-fut', from: 'center', to: 'future', type: 'spoke', curve: 0, label: '' },

  // Outer evolving cycle (non-strictly linear!)
  { id: 'f-1', from: 'curiosity', to: 'investigation', type: 'flow', curve: -26, label: 'Frames question' },
  { id: 'f-2', from: 'investigation', to: 'experiments', type: 'flow', curve: -24, label: 'Tests fairly' },
  { id: 'f-3', from: 'experiments', to: 'discoveries', type: 'flow', curve: -26, label: 'Builds evidence' },
  { id: 'f-4', from: 'discoveries', to: 'innovations', type: 'flow', curve: -26, label: 'Solves needs' },
  { id: 'f-5', from: 'innovations', to: 'future', type: 'flow', curve: -24, label: 'Opens frontiers' },

  // Explicit FEEDBACK LOOPS proving science never ends or moves in one line!
  { id: 'lp-fut-cur', from: 'future', to: 'curiosity', type: 'feedback', curve: -32, label: 'Inspires new questions ↺' },
  { id: 'lp-dis-inv', from: 'discoveries', to: 'investigation', type: 'feedback', curve: 42, label: 'New data → re-observe' },
  { id: 'lp-exp-cur', from: 'experiments', to: 'curiosity', type: 'feedback', curve: 34, label: 'Unexpected results!' },
  { id: 'lp-inn-exp', from: 'innovations', to: 'experiments', type: 'feedback', curve: 38, label: 'Better tools!' },
];
