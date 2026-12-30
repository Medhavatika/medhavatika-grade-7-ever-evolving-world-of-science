export const EDUNOTES_SECTIONS = [
  {
    title: '1. Science Is a Living Process',
    points: [
      'Science is not a finished list of answers to memorize — it is an ongoing habit of observing, questioning, experimenting, and updating explanations.',
      'Like the butterfly and paper plane motif in NCERT Curiosity, simple everyday wonder can inspire life-changing inventions.',
    ],
  },
  {
    title: '2. Interconnected Branches',
    points: [
      'Physics (energy, motion, light, circuits), Chemistry (substances, reactions), Biology (living systems), and Earth & Space Science continuously overlap.',
      'A single real-world event — such as a solar garden lamp or a rusting iron gate — usually connects two or more branches.',
    ],
  },
  {
    title: '3. Knowledge Evolves With Better Tools',
    points: [
      'From Jantar Mantar sundials and water clocks to atomic clocks, and from bare eyes to space telescopes, improved tools reveal fresh evidence.',
      'When new observations contradict old beliefs, scientists revise their models openly instead of ignoring evidence.',
    ],
  },
  {
    title: '4. The Golden Rule of a Fair Test',
    points: [
      'Observe → Ask a testable question → Predict (hypothesis) → Change ONE variable while keeping others constant → Check evidence → Conclude.',
      'Changing two variables at once hides which change actually caused the result.',
    ],
  },
  {
    title: '5. Science, Sustainability & the Future',
    points: [
      'Scientific innovation carries responsibility toward our planet: conserving water, shifting to clean energy, and designing resilient communities.',
      'AI, robotics, space exploration, biotech, and green chemistry all grow out of core Grade 7 ideas.',
    ],
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Why is this chapter called “The Ever-Evolving World of Science”?',
    options: [
      { id: 'a', label: 'Because science textbooks get thicker every decade without changing ideas.' },
      { id: 'b', label: 'Because new observations, tools, and evidence keep expanding and refining what we know.' },
      { id: 'c', label: 'Because scientists only study topics from ancient times.' },
      { id: 'd', label: 'Because once an experiment is done once, nobody may question it again.' },
    ],
    correct: 'b',
    explanation: 'Science evolves continuously: better tools and careful testing reveal new evidence that updates earlier explanations.',
  },
  {
    id: 'q2',
    question: 'A student notices a yellow turmeric (haldi) stain turns reddish-brown when washed with soap. What scientific skill is she using FIRST?',
    options: [
      { id: 'a', label: 'Observation — noticing a surprising change in everyday life' },
      { id: 'b', label: 'Memorizing a formula for exams' },
      { id: 'c', label: 'Ignoring unexpected results' },
      { id: 'd', label: 'Building a rocket engine' },
    ],
    correct: 'a',
    explanation: 'Every scientific investigation starts with noticing a curious detail — here, a colour shift in a natural indicator.',
  },
  {
    id: 'q3',
    question: 'Which pair of science branches best explains a solar-powered garden lamp switching on after sunset?',
    options: [
      { id: 'a', label: 'Biology and Music' },
      { id: 'b', label: 'Earth & Space Science and Physics' },
      { id: 'c', label: 'Only Chemistry' },
      { id: 'd', label: 'Only Biology' },
    ],
    correct: 'b',
    explanation: 'Earth’s rotation creates day and night (Earth & Space), while solar cells and LEDs involve electric current and energy (Physics).',
  },
  {
    id: 'q4',
    question: 'Choose the correct chronological order for how humans measured time:',
    options: [
      { id: 'a', label: 'Atomic clock → Pendulum clock → Sundial → Water clock' },
      { id: 'b', label: 'Sundial → Water clock → Pendulum clock → Atomic clock' },
      { id: 'c', label: 'Pendulum clock → Sundial → Atomic clock → Water clock' },
      { id: 'd', label: 'Water clock → Atomic clock → Sundial → Pendulum clock' },
    ],
    correct: 'b',
    explanation: 'Shadow sundials came first, followed by water clocks (working at night), pendulum clocks (1656), and quartz/atomic clocks today.',
  },
  {
    id: 'q5',
    question: 'Rohan wants to test whether a LID keeps hot tea warm longer. To keep it a FAIR test, what should he do?',
    options: [
      { id: 'a', label: 'Use a steel cup with no lid and an insulated flask with a lid.' },
      { id: 'b', label: 'Use two identical ceramic mugs, same starting temperature, and cover only ONE with a lid.' },
      { id: 'c', label: 'Put one mug in the fridge and leave the other in sunlight.' },
      { id: 'd', label: 'Pour half as much tea into the covered mug.' },
    ],
    correct: 'b',
    explanation: 'A fair test changes only ONE variable (the lid) while keeping mug material, volume, room temperature, and starting heat equal.',
  },
  {
    id: 'q6',
    question: 'Your hypothesis predicted that lemon juice would turn turmeric paper reddish-brown, but it stayed yellow. What should a good scientist do?',
    options: [
      { id: 'a', label: 'Change the recorded colour so the guess looks right.' },
      { id: 'b', label: 'Stop doing experiments forever.' },
      { id: 'c', label: 'Accept the evidence, re-test if needed, and revise the hypothesis.' },
      { id: 'd', label: 'Blame the turmeric paper without checking anything else.' },
    ],
    correct: 'c',
    explanation: 'Real evidence always outweighs a guess. Revising an idea after testing is how science actually progresses!',
  },
  {
    id: 'q7',
    question: 'Why did the Wright Brothers study birds and gliders before adding an engine?',
    options: [
      { id: 'a', label: 'To observe how curved wings create lift and control balance in air.' },
      { id: 'b', label: 'Because engines were illegal in 1903.' },
      { id: 'c', label: 'To test whether paper sinks in water.' },
      { id: 'd', label: 'They never tested gliders at all.' },
    ],
    correct: 'a',
    explanation: 'Observing nature and collecting glider test data helped engineers design wings that could actually lift and steer.',
  },
  {
    id: 'q8',
    question: 'In a village microgrid during 3 cloudy monsoon days, which upgrade works best alongside rooftop solar panels?',
    options: [
      { id: 'a', label: 'Removing all batteries to save cost' },
      { id: 'b', label: 'Adding a rechargeable battery bank and low-power LED lights' },
      { id: 'c', label: 'Switching to high-wattage old filament bulbs' },
      { id: 'd', label: 'Using only printed paper signs' },
    ],
    correct: 'b',
    explanation: 'Solar panels collect less power on cloudy days, so battery storage and efficient LEDs keep essential services running cleanly.',
  },
];

export const JOURNAL_BRANCH_OPTIONS = ['Physics', 'Chemistry', 'Biology', 'Earth & Space'];
