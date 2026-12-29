// Workouts from chapter 14 ("Best Workouts", pages 444-497) of The Men's Health
// Big Book of Exercises. Exercises, sets, reps and rest are the book's; the
// descriptions and instructions are written for this app. Each exercise's cue
// gives the page that explains it in the book.
//
// The routines are seeded into the database like the starter ones, so never
// change a key once shipped.
import type { StarterItem, StarterRoutine, WeekTarget } from './programs';

/** The migration (db/schema.ts) that seeds these routines. */
const SINCE = 4;

type BookRoutine = { key: string; name: string; intro: string; items: StarterItem[] };

type BookPhase = {
  title: string;
  /** Instructions for this phase, on top of the program's. */
  howTo?: string[];
  routines: BookRoutine[];
};

export type BookProgram = {
  key: string;
  name: string;
  /** One line for the program's tile and header. */
  meta: string;
  /** Who designed it and where it is in the book. */
  source: string;
  summary: string;
  howTo: string[];
  phases: BookPhase[];
};

// ---------- Exercises ----------

// [exercise id, page in the book, the book's name when the library's differs]
const MOVES = {
  backExtension: ['zhMwOwE', 258, 'Back extension'],
  bandChinup: ['r1XNRYB', 98, 'Band-assisted chin-up, palms facing you'],
  bbBench: ['EIeI8Vf', 46],
  bbCalf: ['8ozhUIZ', 224],
  bbCloseBench: ['J6Dx1Mu', 47],
  bbCurl: ['25GPyDY', 154],
  bbDeadlift: ['ila4NZS', 248],
  bbFrontSquat: ['zG0zs85', 199],
  bbGoodMorning: ['XlZ4lAC', 254],
  bbJumpSquat: ['1gFNTZV', 202],
  bbPinPress: ['bndCa3Q', 49],
  bbPress: ['Kyd9Rz5', 116, 'Barbell shoulder press'],
  bbRollout: ['7M66AVi', 292],
  bbRow: ['eZyBC3j', 76],
  bbShrug: ['dG7tG5y', 130],
  bbSingleLegSldl: ['gEyURal', 254, 'Single-leg barbell straight-leg deadlift'],
  bbSldl: ['hrVQWvE', 252],
  bbSplitSquat: ['HBYyX94', 206, 'Hold the bar across your upper back'],
  bbSquat: ['qXTaZnJ', 198],
  bbStepUp: ['Kxquu2E', 260],
  bbWideDeadlift: ['ila4NZS', 249, 'Wide-grip deadlift: hands about twice shoulder width'],
  bentArmRaiseRotation: ['gf-bent-arm-raise-rotation', 128],
  birdDog: ['gf-bird-dog', 283],
  bwBulgarian: ['C31LMnP', 210, 'Bodyweight Bulgarian split squat'],
  bwLunge: ['kMzUs9Y', 217],
  bwSideLunge: ['gf-bodyweight-side-lunge', 221],
  bwSquat: ['gf-bodyweight-squat', 190],
  cableCorePress: ['gf-cable-core-press', 295],
  cableDiagonalRaise: ['gf-cable-diagonal-raise', 139],
  cableFacePull: ['gf-cable-face-pull', 108],
  cableHipAdduction: ['hBGWILP', 222],
  cableRow: ['hvV79Si', 92],
  cableRowToNeck: ['gf-cable-row-to-neck', 95],
  catCamel: ['gf-cat-camel', 283],
  chinup: ['T2mxWqc', 96],
  chop: ['gf-half-kneeling-chop', 297],
  clamshell: ['gf-clamshell', 267],
  closePushup: ['x6KpKpq', 38],
  comboRaise: ['xMjBKwn', 129, 'Combo shoulder raise'],
  coreStabilization: ['gf-core-stabilization', 334],
  crunch: ['TFqbd8t', 314],
  dbBench: ['SpYC0Kp', 52],
  dbBulgarian: ['qx4fgX7', 210, 'Dumbbell Bulgarian split squat'],
  dbChop: ['gf-dumbbell-chop', 304],
  dbCurl: ['3s4NnTh', 156],
  dbDeadlift: ['nUwVh7b', 250],
  dbFrontSquat: ['gf-dumbbell-front-squat', 204],
  dbHangPull: ['gf-dumbbell-hang-pull', 347],
  dbIncline: ['ns0SIbU', 54],
  dbLunge: ['RRWFUcw', 216],
  dbLungeRotation: ['gf-dumbbell-lunge-rotation', 219],
  dbLyingTriceps: ['mpKZGWz', 168],
  dbPress: ['A6wtbuL', 120, 'Dumbbell shoulder press'],
  dbPushPress: ['FS63wTN', 121],
  dbReverseLunge: ['SSsBDwB', 217],
  dbRow: ['BJ0Hz5L', 78],
  dbRowElbowsOut: ['BJ0Hz5L', 78, 'Elbows-out row: palms back, elbows wide'],
  dbRowKneeling: ['C0MA9bC', 80, 'One knee and hand on the bench, palm facing in'],
  dbRowLying: ['7vG5o25', 80, 'Chest on the bench, palms facing each other'],
  dbRowRotation: ['gf-dumbbell-row-rotation', 82],
  dbRowSingleLeg: ['gf-single-leg-dumbbell-row', 79],
  dbShrug: ['NJzBsGJ', 133],
  dbSideLungeTouch: ['gf-dumbbell-side-lunge-touch', 221],
  dbSingleLegCalf: ['1kB3Wmk', 226],
  dbSinglePress: ['1TkiAFK', 122],
  dbSldl: ['oom75KC', 256],
  dbSnatch: ['6pTkI99', 349],
  dbSplitSquat: ['gf-dumbbell-split-squat', 209],
  dbSquat: ['HsvHqgf', 203],
  dbStepUp: ['aXtJhlg', 262],
  dbSwing: ['gf-single-arm-dumbbell-swing', 268],
  dbThruster: ['gf-dumbbell-thruster', 343],
  dbWalkingLunge: ['RRWFUcw', 217, 'Walking lunge: step forward into every rep'],
  declinePushup: ['i5cEhka', 36],
  depthJump: ['gf-depth-jump', 195],
  dip: ['X6C6i5Y', 44],
  elbowToFootLunge: ['DFGXwZr', 427, 'Elbow-to-foot lunge: lunge forward and take your elbow down to the inside of your front foot'],
  elevatedInvertedRow: ['Mxa7Cr8', 74, 'Inverted row with feet raised'],
  explosivePushup: ['Snj1wSv', 42, 'Explosive push-up: push hard enough that your hands leave the floor'],
  ezLyingTriceps: ['6CKUx7o', 164, 'EZ-bar lying triceps extension'],
  ezReverseCurl: ['Y5X65IB', 153],
  floorInvertedPress: ['gf-floor-inverted-shoulder-press', 123],
  floorYti: ['gf-floor-yti-raise', 86],
  frontRaise: ['3eGE2JC', 124],
  gobletSquat: ['yn8yg1r', 204],
  groiners: ['gf-groiners', 365],
  hammerCurl: ['2NpxjC1', 158],
  hammerCurlPress: ['LeaZOIz', 161, 'Hammer curl to press: move both arms together'],
  highBoxJump: ['gf-high-box-jump', 195],
  hipCrossover: ['gf-hip-crossover', 303],
  hipFlexorStretch: ['gf-kneeling-hip-flexor-stretch', 228],
  hipRaise: ['u0cNiij', 236, 'Hip raise'],
  hipRaiseBall: ['gf-swiss-ball-feet-hip-raise', 239],
  hipRaisePressOut: ['gf-hip-raise-knee-press-out', 238],
  inchworm: ['TV87DNB', 428],
  inclineY: ['PbzNu7c', 86],
  inclineYtwl: ['gf-incline-ytwl-raise', 86],
  invertedHamstring: ['gf-inverted-hamstring', 428],
  invertedPress: ['gf-inverted-shoulder-press', 123],
  invertedRow: ['bZGHsAZ', 72],
  isoJumpSquat: ['LIlE5Tn', 194, 'Iso-explosive jump squat: hold the bottom for 5 seconds, then jump'],
  isoPushup: ['Snj1wSv', 42, 'Iso-explosive push-up: hold the bottom for 5 seconds, then push up hard'],
  jumpRope: ['e1e76I2', null],
  jumpingJacks: ['gf-jumping-jacks', 421],
  kbSwing: ['gf-single-arm-kettlebell-swing', 268],
  latPulldown: ['eYnzaCm', 102],
  latPulldownUnderhand: ['xBYcQHj', 104],
  lateralBandWalk: ['O95afRA', 267, 'Lateral band walk: step sideways, keeping the band tight'],
  lateralRaise: ['DsgkuIt', 126],
  lowSideLunge: ['gf-low-side-to-side-lunge', 425],
  lyingRotation: ['bmBf7LN', 138],
  mbPushup: ['8K7m2SS', 40, 'Both hands on the ball'],
  mbSlam: ['oHg8eop', 320],
  mbVup: ['gf-medicine-ball-v-up', 317],
  mountainClimber: ['RJgzwny', 288],
  negativeChinup: ['T2mxWqc', 98, 'Negative chin-up: start at the top and take 3 seconds to lower until your arms are straight'],
  overheadLunge: ['gf-overhead-dumbbell-lunge', 219],
  partialSingleLegSquat: ['nqs5HGV', 197, 'Partial single-leg squat: only go as low as you can control'],
  pistol: ['nqs5HGV', 197],
  plank: ['hCjGsRQ', 278, 'Plank, both feet down'],
  prisonerSquat: ['gf-prisoner-squat', 192],
  proneCobra: ['gf-prone-cobra', 295],
  pullup: ['lBDjFxJ', 99],
  pullupWide: ['Qqi7bko', 99],
  pushup: ['I4hDWkc', 34],
  pushupPlus: ['pvBMLHA', 64],
  pushupPositionRow: ['gf-dumbbell-push-up-position-row', 43],
  pushupRow: ['gf-push-up-and-row', 43],
  rearLateral: ['v1qBec9', 83],
  reverseChop: ['gf-half-kneeling-reverse-chop', 299],
  reverseCrunch: ['nCU1Ekp', 322],
  reverseHipRaise: ['OrETs32', 246, 'Reverse hip raise'],
  reverseLungePress: ['gf-reverse-lunge-press', 344],
  rotationalChop: ['fhZQPlV', 307, 'Standing rotational chop'],
  run: ['y5p0H8a', null, 'Treadmill, bike or outside'],
  runInPlace: ['oLrKqDH', null, 'Run in place'],
  scaption: ['AQ0mC4Y', 129, 'Scaption: raise your arms slightly in front of your body, thumbs up'],
  seatedRotation: ['gf-seated-dumbbell-external-rotation', 136],
  sideCrunch: ['QUDd8WS', 332, 'Side crunch'],
  sideLungePress: ['gf-side-lunge-press', 345],
  sideLyingRotation: ['gf-side-lying-thoracic-rotation', 423],
  sidePlank: ['RKjH6Lt', 284, 'Side plank, each side'],
  sidePlankSingleLeg: ['WL4EmxJ', 285, 'Single-leg side plank: keep your top leg raised, each side'],
  singleLegHipRaise: ['rmEukuS', 240, 'Single-leg hip raise'],
  singleLegSquat: ['nqs5HGV', 196, 'Single-leg squat'],
  splitJump: ['PM1PZjg', 211, 'Split jump'],
  squatThrust: ['gf-squat-thrust', 422],
  stepUpPress: ['gf-step-up-press', 344],
  swissCrunch: ['MCUhf1F', 318],
  swissJackknife: ['gf-swiss-ball-jackknife', 290],
  swissLegCurl: ['gf-swiss-ball-leg-curl', 243],
  swissLegCurlSingle: ['gf-single-leg-swiss-ball-leg-curl', 244],
  swissPike: ['gf-swiss-ball-pike', 328],
  swissRollout: ['gf-swiss-ball-rollout', 292],
  swissT: ['gf-swiss-ball-t-raise', 88],
  swissTwist: ['gf-swiss-ball-russian-twist', 302],
  swissW: ['gf-swiss-ball-w-raise', 90],
  swissY: ['gf-swiss-ball-y-raise', 87],
  tPushup: ['KhHJ338', 41, 'T push-up'],
  tricepsPressdown: ['3ZflifB', 173],
  walk: ['rjiM4L3', null, 'Easy walk'],
  walkingKneeHugs: ['gf-walking-knee-hugs', 429],
  walkingLunge: ['IZVHb27', 217],
  wallSlide: ['gf-wall-slide', 422],
  weightedSitup: ['gf-weighted-sit-up', 313],
  widePlankLift: ['gf-wide-plank-arm-leg-lift', 281],
  wristCurl: ['82LxxkW', 176],
} satisfies Record<string, readonly [id: string, page: number | null, name?: string]>;

type Move = keyof typeof MOVES;

// ---------- Item shorthand ----------

/** 12 reps, a '10-12' range, a '10>5' pyramid, '30s' of work, or 'AMAP'. */
type Reps = number | `${number}-${number}` | `${number}>${number}` | `${number}s` | 'AMAP';
/** A fixed number of sets or a range, which starts you with the top of it. */
type Sets = number | `${number}-${number}`;
/** Seconds, or a [from, to] range. */
type Rest = number | readonly [number, number];

function parseReps(reps: Reps): { reps?: number; seconds?: number; text: string | null } {
  if (typeof reps === 'number') return { reps, text: null };
  if (reps === 'AMAP') return { text: 'AMAP' };
  const n = parseInt(reps, 10);
  if (reps.endsWith('s')) return { seconds: n, text: null };
  return { reps: n, text: reps.replace('-', '–').replace('>', '→') };
}

function item(
  label: string,
  move: Move,
  sets: Sets,
  reps: Reps,
  rest?: Rest,
  cue?: string,
  /** Replaces the "sets × reps" label. */
  scheme?: string,
): StarterItem {
  const [id, page, name] = MOVES[move] as readonly [string, number | null, string?];
  const r = parseReps(reps);
  const setCount = typeof sets === 'number' ? sets : Number(sets.split('-')[1]);
  const setText = typeof sets === 'number' ? null : sets.replace('-', '–');
  return {
    id,
    label,
    sets: setCount,
    reps: r.reps,
    seconds: r.seconds,
    scheme:
      scheme ?? (setText || r.text ? `${setText ?? setCount} × ${r.text ?? r.reps ?? `${r.seconds} s`}` : undefined),
    rest: typeof rest === 'object' ? rest[0] : rest,
    restMax: typeof rest === 'object' ? rest[1] : undefined,
    cue: [name, cue, page && `Book p. ${page}`].filter(Boolean).join('. ') || undefined,
  };
}

const warmup = (move: Move, reps: Reps, cue?: string) => item('Warm-up', move, 1, reps, 0, cue);

/** An item whose targets change every week: one [sets, reps, rest] per week. */
function weekly(label: string, move: Move, weeks: [sets: number, reps: number | `${number}s`, rest: number][], cue?: string) {
  const targets: WeekTarget[] = weeks.map(([sets, reps, rest]) => {
    const r = parseReps(reps);
    return { sets, reps: r.reps, seconds: r.seconds, rest };
  });
  const [sets, reps, rest] = weeks[0];
  return { ...item(label, move, sets, reps, rest, cue), weeks: targets };
}

const HOLD_1 = 'Hold each rep for 1 second, relax briefly, repeat';
const HOLD_5 = 'Hold each rep for 5 seconds, relax briefly, repeat';
const LONG: Rest = [120, 180];
const MED: Rest = [60, 90];

// ---------- Programs ----------

const fifteen: BookProgram = {
  key: 'fifteen-minute',
  name: '15-Minute Workouts',
  meta: '10 workouts · 3 days a week',
  source: 'Book pages 492–495',
  summary:
    'Ten fast, intense sessions for when time is short. The book cites research in which three 15-minute lifting sessions a week doubled beginners’ strength, and nearly everyone kept it up.',
  howTo: [
    'Option 1: pick one workout and do it three times a week, with at least a day’s rest after each. Switch to a new one after 2 or 3 weeks.',
    'Option 2: pick two and alternate them three days a week, so 1-2-1 one week and 2-1-2 the next. Pick two new ones after 4 weeks.',
    'Every set should get hard without reaching complete failure. Swap a bodyweight move for an easier or harder version if you need to.',
    'Too fast at first? Rest longer and do as much as you can in 15 minutes, then a little more each time.',
  ],
  phases: [
    {
      title: 'Workouts 1–10',
      routines: [
        {
          key: 'mh-15-1',
          name: '15-Minute Workout 1',
          intro: 'One non-stop circuit of squat, push, hinge, pull and core.',
          items: [
            item('1A', 'bbSquat', 3, 15, 0),
            item('1B', 'pushup', 3, 'AMAP', 0),
            item('1C', 'hipRaise', 3, '12-15', 0),
            item('1D', 'dbRow', 3, '10-12', 0),
            item('1E', 'plank', 3, '30s', 0),
          ],
        },
        {
          key: 'mh-15-2',
          name: '15-Minute Workout 2',
          intro: 'A Swiss-ball and push-up circuit, then chin-ups paired with shoulder presses.',
          items: [
            item('1A', 'swissLegCurl', 3, 'AMAP', 0),
            item('1B', 'pushupPlus', 3, 'AMAP', 0),
            item('1C', 'swissJackknife', 3, 'AMAP', 30),
            item('2A', 'chinup', '2-3', 'AMAP', 30),
            item('2B', 'dbPress', '2-3', '8-10', 30),
          ],
        },
        {
          key: 'mh-15-3',
          name: '15-Minute Workout 3',
          intro: 'Lunge and press first, then a chin-up, side plank and push-up circuit.',
          items: [
            item('1', 'reverseLungePress', 3, '10-12', 60),
            item('2A', 'chinup', 3, 'AMAP', 0),
            item('2B', 'sidePlank', 3, '30s', 0),
            item('2C', 'pushup', 3, 'AMAP', 45),
          ],
        },
        {
          key: 'mh-15-4',
          name: '15-Minute Workout 4',
          intro: 'Swings, rows and thrusters: one pair of dumbbells and a Swiss ball.',
          items: [
            item('1A', 'dbSwing', 3, 12, 30),
            item('1B', 'pushupRow', 3, 12, 30),
            item('2A', 'dbThruster', 2, 12, 30),
            item('2B', 'swissJackknife', 2, '12-15', 30),
          ],
        },
        {
          key: 'mh-15-5',
          name: '15-Minute Workout 5',
          intro: 'Side lunges with a press, then a single-leg circuit.',
          items: [
            item('1', 'sideLungePress', 3, '10-12', 60),
            item('2A', 'dbRowSingleLeg', 3, '12-15', 0),
            item('2B', 'singleLegHipRaise', 3, 'AMAP', 0),
            item('2C', 'tPushup', 3, 'AMAP', 30),
          ],
        },
        {
          key: 'mh-15-6',
          name: '15-Minute Workout 6',
          intro: 'A five-move dumbbell circuit with rest only at the end of each round.',
          items: [
            item('1A', 'overheadLunge', 3, '10-12', 0),
            item('1B', 'dbRowRotation', 3, '10-12', 0),
            item('1C', 'stepUpPress', 3, '10-12', 0),
            item('1D', 'pushup', 3, 'AMAP', 0),
            item('1E', 'proneCobra', 3, '30s', 60),
          ],
        },
        {
          key: 'mh-15-7',
          name: '15-Minute Workout 7',
          intro: 'Heavy wide-grip deadlifts, then a chest, core and leg circuit.',
          items: [
            item('1', 'bbWideDeadlift', 4, 5, 90),
            item('2A', 'dbIncline', 2, '10-12', 0),
            item('2B', 'swissTwist', 2, '10-12', 0),
            item('2C', 'dbLunge', 2, '10-12', 60),
          ],
        },
        {
          key: 'mh-15-8',
          name: '15-Minute Workout 8',
          intro: 'Strength moves mixed with 30-second bursts.',
          items: [
            item('1A', 'bbGoodMorning', 3, 8, 0),
            item('1B', 'dbBench', 3, 8, 0),
            item('1C', 'bwSquat', 3, '30s', 0),
            item('1D', 'dbRow', 3, 10, 0),
            item('1E', 'mountainClimber', 3, '30s', [15, 30]),
          ],
        },
        {
          key: 'mh-15-9',
          name: '15-Minute Workout 9',
          intro: 'Heavy dumbbell lifts with jump rope in between.',
          items: [
            item('1A', 'dbDeadlift', 4, 6, 0),
            item('1B', 'jumpRope', 4, '45s', 0),
            item('1C', 'dbPushPress', 4, 6, 0),
            item('1D', 'jumpRope', 4, '45s', 60),
          ],
        },
        {
          key: 'mh-15-10',
          name: '15-Minute Workout 10',
          intro: 'Front squats, then a row, core, swing and push-up circuit.',
          items: [
            item('1', 'bbFrontSquat', 3, '6-8', 60),
            item('2A', 'bbRow', 3, '6-8', 0),
            item('2B', 'coreStabilization', 3, '30s', 0),
            item('2C', 'dbSwing', 3, '10-12', 0),
            item('2D', 'declinePushup', 3, 'AMAP', 30),
          ],
        },
      ],
    },
  ],
};

const SHAPE_WALK_IN = item('Warm-up', 'walk', 1, '180s', 0, 'Easy pace, about 30–50% effort', '3–5 min');
const SHAPE_COOL_DOWN = item('Cool-down', 'walk', 1, '180s', 0, 'Easy pace', '3–5 min');

const backInShape: BookProgram = {
  key: 'get-back-in-shape',
  name: 'Get Back in Shape',
  meta: '12 weeks · 3 weight days + cardio',
  source: 'By Joe Dowdell · book pages 444–449',
  summary:
    'For beginners, or anyone back after a long break. Three 4-week phases build muscle and burn fat while fixing the weak spots that come from sitting too much.',
  howTo: [
    'Do the weights three days a week with a day of rest between, for example Monday, Wednesday and Friday. Do the cardio on days in between.',
    'Start every weights session with its warm-up, which is included at the top of each routine.',
  ],
  phases: [
    {
      title: 'Phase 1: Weeks 1–4',
      howTo: [
        'Do the cardio twice a week. If you can’t train five days, do it straight after two of your weights sessions.',
      ],
      routines: [
        {
          key: 'mh-shape-1-weights',
          name: 'Back in Shape 1: Weights',
          intro: 'Full-body weights for the first four weeks.',
          items: [
            warmup('sideLyingRotation', 5),
            warmup('bwLunge', 4),
            warmup('lowSideLunge', 4),
            warmup('hipRaisePressOut', '10-12'),
            warmup('plank', '4-6', HOLD_1),
            warmup('swissW', '8-10'),
            item('1A', 'bbSquat', '2-3', '10-12', 60, 'Too hard? Do a bodyweight squat'),
            item('1B', 'pushup', '2-3', '10-12', 60, 'Too hard? Raise your hands on a bench or drop to your knees'),
            item('2A', 'hipRaiseBall', '2-3', '10-12', 60),
            item('2B', 'cableRowToNeck', '2-3', '10-12', 60),
            item('3A', 'reverseCrunch', '2-3', '10-12', 60),
            item('3B', 'proneCobra', '2-3', '10-12', 60, HOLD_1),
          ],
        },
        {
          key: 'mh-shape-1-cardio',
          name: 'Back in Shape 1: Cardio',
          intro: 'Treadmill incline intervals. Start with three and work up to five over the four weeks.',
          items: [
            SHAPE_WALK_IN,
            item('Intervals', 'walk', 3, '120s', 120, 'Raise the incline until you reach 40–60% effort for 2 minutes, then 2 minutes flat'),
            SHAPE_COOL_DOWN,
          ],
        },
      ],
    },
    {
      title: 'Phase 2: Weeks 5–8',
      howTo: ['Do cardio three times a week: Intervals on the first two cardio days and Aerobic on the third.'],
      routines: [
        {
          key: 'mh-shape-2-weights',
          name: 'Back in Shape 2: Weights',
          intro: 'Full-body weights with more single-leg and pulling work.',
          items: [
            warmup('hipCrossover', 5),
            warmup('elbowToFootLunge', 4),
            warmup('bwSideLunge', 4),
            warmup('clamshell', '8-10'),
            warmup('sidePlank', '4-6', HOLD_1),
            warmup('swissT', '8-10'),
            item('1A', 'dbSplitSquat', '2-3', '10-12', 60),
            item('1B', 'dbBench', '2-3', '10-12', 60),
            item('2A', 'swissLegCurl', '2-3', '10-12', 60),
            item('2B', 'bandChinup', '2-3', '10-12', 60),
            item('3A', 'sideCrunch', '2-3', '8-10', 60, 'Hold the top of each crunch for 2 seconds'),
            item('3B', 'birdDog', '2-3', '8-10', 60, HOLD_1),
          ],
        },
        {
          key: 'mh-shape-2-intervals',
          name: 'Back in Shape 2: Intervals',
          intro: 'Start with four intervals and work up to six over the four weeks.',
          items: [
            SHAPE_WALK_IN,
            item('Intervals', 'run', 4, '60s', 120, '65–75% effort for 60 seconds, then 2 minutes at 3.5 mph (5.6 km/h)'),
            SHAPE_COOL_DOWN,
          ],
        },
        {
          key: 'mh-shape-2-aerobic',
          name: 'Back in Shape 2: Aerobic',
          intro: 'One steady effort. Start at 15 minutes and work up to 25.',
          items: [SHAPE_WALK_IN, item('Steady', 'run', 1, '900s', 0, 'Speed or incline that keeps you at 40–60% effort', '15–25 min')],
        },
      ],
    },
    {
      title: 'Phase 3: Weeks 9–12',
      howTo: [
        'Alternate Workouts A and B over your three weights days: A-B-A one week, B-A-B the next.',
        'Do cardio three times a week: intervals on the first two cardio days and Aerobic on the third. Use Intervals A in weeks 9 and 10 and Intervals B in weeks 11 and 12.',
      ],
      routines: [
        {
          key: 'mh-shape-3-a',
          name: 'Back in Shape 3: Workout A',
          intro: 'Deadlifts, incline presses and rows.',
          items: [
            warmup('catCamel', '5-6'),
            warmup('elbowToFootLunge', 4),
            warmup('walkingKneeHugs', 5),
            warmup('lateralBandWalk', '10-12'),
            warmup('inchworm', '3-5'),
            warmup('swissY', '8-10'),
            item('1A', 'bbDeadlift', 3, '8-10', 60),
            item('1B', 'dbIncline', 3, '8-10', 60),
            item('2A', 'partialSingleLegSquat', 3, '8-10', 60),
            item('2B', 'dbRowKneeling', 3, '8-10', 60),
            item('3A', 'hammerCurlPress', 3, '8-10', 60),
            item('3B', 'swissCrunch', 3, '8-10', 60),
          ],
        },
        {
          key: 'mh-shape-3-b',
          name: 'Back in Shape 3: Workout B',
          intro: 'Step-ups, bench presses and straight-leg deadlifts.',
          items: [
            warmup('catCamel', '5-6'),
            warmup('elbowToFootLunge', 4),
            warmup('walkingKneeHugs', 5),
            warmup('lateralBandWalk', '10-12'),
            warmup('inchworm', '3-5'),
            warmup('swissY', '8-10'),
            item('1A', 'dbStepUp', 3, '10-12', 60),
            item('1B', 'dbBench', 3, '10-12', 60),
            item('2A', 'bbSldl', 3, '8-10', 60),
            item('2B', 'rearLateral', 3, '10-12', 60),
            item('3A', 'dbLyingTriceps', 3, '8-10', 60),
            item('3B', 'backExtension', 3, '8-10', 60),
          ],
        },
        {
          key: 'mh-shape-3-intervals-a',
          name: 'Back in Shape 3: Intervals A',
          intro: 'For weeks 9 and 10. Start with five intervals and work up to seven.',
          items: [
            item('Intervals', 'run', 5, '45s', 120, '70–80% effort for 45 seconds, then 2 minutes at 3.5 mph (5.6 km/h)'),
            SHAPE_COOL_DOWN,
          ],
        },
        {
          key: 'mh-shape-3-intervals-b',
          name: 'Back in Shape 3: Intervals B',
          intro: 'For weeks 11 and 12. Start with six intervals and work up to eight.',
          items: [
            item('Intervals', 'run', 6, '30s', 90, '70–80% effort for 30 seconds, then 90 seconds at 3.5 mph (5.6 km/h)'),
            SHAPE_COOL_DOWN,
          ],
        },
        {
          key: 'mh-shape-3-aerobic',
          name: 'Back in Shape 3: Aerobic',
          intro: 'One steady effort. Work up to 30 minutes at 60% effort.',
          items: [item('Steady', 'run', 1, '1500s', 0, 'Speed or incline that keeps you at 40–60% effort', '25–30 min')],
        },
      ],
    },
  ],
};

const TEN_MINUTES = 'Use a weight you can lift 10–12 times and log your total reps as one set';
const TEN_SCHEME = '10 min of triples';
const PICK_CORE = 'Your choice of core move: 2 × 10–12, or hold a plank for 30 seconds. Edit the routine to swap it';
const PICK_ARMS = 'Your choice of arm move. Edit the routine to swap it';
const TEN_FINISHER = item('Cardio', 'run', 10, '30s', 30, 'About 90% effort for 30 seconds, rest 30 seconds, for 10 minutes');

const crowdedGym: BookProgram = {
  key: 'crowded-gym',
  name: 'Crowded Gym',
  meta: '3 separate plans · 3 days a week',
  source: 'By Craig Ballantyne, Nick Nilsson and Stephen Cabral · book pages 450–455',
  summary:
    'Three plans that build muscle and burn fat without waiting for equipment. You stay in one spot with one pair of dumbbells, one station or just some floor space. Pick one plan.',
  howTo: ['Train three days a week with at least a day of rest after each session, for example Monday, Wednesday and Friday.'],
  phases: [
    {
      title: 'Plan 1: One pair of dumbbells',
      howTo: ['Do Workouts A, B and C once a week each. You shouldn’t need to change weights between exercises.'],
      routines: [
        {
          key: 'mh-crowd-1-a',
          name: 'Crowded Gym 1: Workout A',
          intro: 'Chest, back and legs with one pair of dumbbells.',
          items: [
            item('1A', 'dbBench', 4, 8, 60),
            item('1B', 'dbRowKneeling', 4, '8-12', 60),
            item('2A', 'dbIncline', 3, 5, 0),
            item('2B', 'dbSquat', 3, 12, 60),
          ],
        },
        {
          key: 'mh-crowd-1-b',
          name: 'Crowded Gym 1: Workout B',
          intro: 'Legs, shoulders and hips with one pair of dumbbells.',
          items: [
            item('1A', 'dbSplitSquat', 4, 8, 60),
            item('1B', 'dbSinglePress', 4, 12, 60),
            item('2A', 'dbSldl', 3, 10, 0),
            item('2B', 'dbSwing', 3, '15-20', 60),
          ],
        },
        {
          key: 'mh-crowd-1-c',
          name: 'Crowded Gym 1: Workout C',
          intro: 'Step-ups, rows and arms with one pair of dumbbells.',
          items: [
            item('1A', 'dbStepUp', 4, 8, 60),
            item('1B', 'dbRowLying', 4, 12, 60),
            item('2A', 'dbCurl', 4, 10, 0),
            item('2B', 'dbLyingTriceps', 4, 12, 60),
          ],
        },
      ],
    },
    {
      title: 'Plan 2: 10 minutes per station',
      howTo: [
        'Do Workouts A, B and C once a week each. Each takes about 45 minutes, plus the cardio straight after.',
        'Exercises 1 to 3: set a timer for 10 minutes. Do 3 reps, rest 10 seconds and repeat. When you can’t get 3 reps, rest 20 seconds between sets from then on, then 30, and so on until time is up.',
        'Exercises 4 and 5: do 2 sets of 10–12 with the heaviest weight that lets you finish, resting 60 seconds.',
        'Add 5–10 lb (2–5 kg) to each exercise every week.',
      ],
      routines: [
        {
          key: 'mh-crowd-2-a',
          name: 'Crowded Gym 2: Workout A',
          intro: 'Bench press, chin-ups and squats, 10 minutes each.',
          items: [
            item('1', 'dbBench', 1, 'AMAP', undefined, TEN_MINUTES, TEN_SCHEME),
            item('2', 'chinup', 1, 'AMAP', undefined, 'Log your total reps as one set', TEN_SCHEME),
            item('3', 'bbSquat', 1, 'AMAP', undefined, TEN_MINUTES, TEN_SCHEME),
            item('4', 'plank', 2, '30s', 60, PICK_CORE),
            item('5', 'dbCurl', 2, '10-12', 60, PICK_ARMS),
            TEN_FINISHER,
          ],
        },
        {
          key: 'mh-crowd-2-b',
          name: 'Crowded Gym 2: Workout B',
          intro: 'Split squats, bench press and rows, 10 minutes each.',
          items: [
            item('1', 'dbSplitSquat', 1, 'AMAP', undefined, TEN_MINUTES, TEN_SCHEME),
            item('2', 'bbBench', 1, 'AMAP', undefined, TEN_MINUTES, TEN_SCHEME),
            item('3', 'bbRow', 1, 'AMAP', undefined, TEN_MINUTES, TEN_SCHEME),
            item('4', 'sidePlank', 2, '30s', 60, PICK_CORE),
            item('5', 'dbLyingTriceps', 2, '10-12', 60, PICK_ARMS),
            TEN_FINISHER,
          ],
        },
        {
          key: 'mh-crowd-2-c',
          name: 'Crowded Gym 2: Workout C',
          intro: 'Deadlifts, push-ups and front squats, 10 minutes each.',
          items: [
            item('1', 'bbDeadlift', 1, 'AMAP', undefined, TEN_MINUTES, TEN_SCHEME),
            item('2', 'pushup', 1, 'AMAP', undefined, 'Log your total reps as one set', TEN_SCHEME),
            item('3', 'bbFrontSquat', 1, 'AMAP', undefined, TEN_MINUTES, TEN_SCHEME),
            item('4', 'plank', 2, '30s', 60, PICK_CORE),
            item('5', 'hammerCurl', 2, '10-12', 60, PICK_ARMS),
            TEN_FINISHER,
          ],
        },
      ],
    },
    {
      title: 'Plan 3: No bench or rack',
      howTo: ['An 8-week plan. Do the same workout three days a week, and move to the second one after 4 weeks.'],
      routines: [
        {
          key: 'mh-crowd-3-1',
          name: 'Crowded Gym 3: Weeks 1–4',
          intro: 'All you need is a little space, dumbbells, a medicine ball and a Swiss ball.',
          items: [
            warmup('bwSideLunge', 12),
            warmup('wallSlide', 12),
            warmup('inchworm', 10),
            item('1A', 'mbPushup', 3, 'AMAP', 0, 'Can’t do 8? Use an easier push-up'),
            item('1B', 'dbRow', 3, '10-12', 0),
            item('1C', 'dbFrontSquat', 3, 10, MED),
            item('2A', 'swissPike', '2-3', '10-15', 0),
            item('2B', 'singleLegHipRaise', '2-3', '12-15', MED),
          ],
        },
        {
          key: 'mh-crowd-3-2',
          name: 'Crowded Gym 3: Weeks 5–8',
          intro: 'Push presses, push-up rows and split squats for the second month.',
          items: [
            warmup('groiners', 24),
            warmup('seatedRotation', 12),
            warmup('mbSlam', 12),
            item('1A', 'dbPushPress', 3, 8, 0),
            item('1B', 'pushupRow', 3, '10-12', 0),
            item('1C', 'dbBulgarian', 3, 10, MED),
            item('2A', 'dbChop', '2-3', 12, 0),
            item('2B', 'proneCobra', '2-3', '12-15', MED, HOLD_1),
          ],
        },
      ],
    },
  ],
};

type Weeks = [number, number | `${number}s`, number][];
const FL_SPRINT = '90–95% effort for 30 seconds, then slow to about 50% for 2 minutes';
const sprints = (sets: number[]): Weeks => sets.map((n) => [n, '30s', 120]);
const BLOCKS = 'Where the cardio sets are split, like 5 + 5, rest 5–10 minutes between the blocks.';

const FL1_A: Weeks = [[2, 15, 75], [3, 12, 75], [3, 10, 75], [2, 10, 75]];
const FL1_B: Weeks = [[2, 12, 75], [3, 10, 75], [3, 8, 75], [2, 10, 75]];
const FL2_A: Weeks = [[3, 8, 60], [3, 10, 60], [4, 8, 60], [3, 10, 60]];
const FL2_B: Weeks = [[3, 8, 75], [3, 10, 75], [4, 8, 75], [3, 10, 75]];
const FL2_B12: Weeks = [[3, 12, 75], [3, 10, 75], [4, 8, 75], [3, 10, 75]];
const FL3_A: Weeks = [[3, 15, 60], [3, 12, 45], [4, 10, 45], [3, 8, 30]];
const FL3_BC: Weeks = [[3, 12, 60], [3, 10, 45], [4, 8, 45], [3, 10, 30]];
const FL_CORE: Weeks = [[3, 8, 30], [3, 10, 30], [3, 12, 30], [3, 10, 30]];

const fatLoss: BookProgram = {
  key: 'fat-loss',
  name: 'Ultimate Fat Loss',
  meta: '12 weeks · 3 weight + 3 cardio days',
  source: 'By Bill Hartman · book pages 456–463',
  summary:
    'An intense 12-week plan built to keep you burning calories for hours after training. The sets, reps and rest change every week, so pick your week on the routine before you start.',
  howTo: [
    'Do Workouts A, B and C once a week each with a day of rest after each one, for example Monday, Wednesday and Friday.',
    'Do cardio on the days in between, for example Tuesday, Thursday and Saturday.',
    'Each phase counts its own weeks 1 to 4, so week 5 of the program is week 1 of Phase 2.',
  ],
  phases: [
    {
      title: 'Phase 1: Weeks 1–4',
      routines: [
        {
          key: 'mh-fat-1-a',
          name: 'Fat Loss 1: Workout A',
          intro: 'Step-ups, bench presses, rows and shoulders.',
          items: [
            weekly('1A', 'bbStepUp', FL1_A),
            weekly('1B', 'dbBench', FL1_A),
            weekly('2A', 'dbRow', FL1_A),
            weekly('2B', 'scaption', FL1_A),
            weekly('3A', 'seatedRotation', [[2, 15, 30], [2, 12, 30], [2, 10, 30], [2, 10, 30]]),
            weekly('3B', 'plank', [[2, 8, 30], [2, 10, 30], [2, 12, 30], [2, 10, 30]], HOLD_5),
          ],
        },
        {
          key: 'mh-fat-1-b',
          name: 'Fat Loss 1: Workout B',
          intro: 'Split squats, push-ups, inverted rows and shoulders.',
          items: [
            weekly('1A', 'bbSplitSquat', [[2, 15, 75], [3, 15, 75], [3, 12, 75], [2, 12, 75]]),
            weekly('1B', 'pushup', FL1_B),
            weekly('2A', 'invertedRow', FL1_B),
            weekly('2B', 'comboRaise', FL1_B),
            weekly('3', 'lyingRotation', [[2, 12, 30], [3, 10, 30], [3, 8, 30], [2, 10, 30]]),
            weekly('4', 'sidePlank', [[2, 8, 30], [2, 10, 30], [2, 12, 30], [2, 10, 30]], HOLD_5),
          ],
        },
        {
          key: 'mh-fat-1-c',
          name: 'Fat Loss 1: Workout C',
          intro: 'The same moves as Workout A, a little heavier for fewer reps.',
          items: [
            weekly('1A', 'bbStepUp', FL1_B),
            weekly('1B', 'dbBench', FL1_B),
            weekly('2A', 'dbRow', FL1_B),
            weekly('2B', 'scaption', FL1_B),
            weekly('3A', 'seatedRotation', [[2, 12, 30], [2, 10, 30], [3, 8, 30], [2, 10, 30]]),
            weekly('3B', 'plank', [[2, 8, 30], [2, 12, 30], [2, 12, 30], [2, 10, 30]], HOLD_5),
          ],
        },
        {
          key: 'mh-fat-1-cardio',
          name: 'Fat Loss 1: Cardio',
          intro: 'Go for 40 minutes the first time and add 5 minutes every session.',
          items: [
            item('Steady', 'run', 1, '2400s', 0, 'Keep to 65–70% effort. Incline walking, running, cycling or swimming all work', '40 min, +5 each time'),
          ],
        },
      ],
    },
    {
      title: 'Phase 2: Weeks 5–8',
      howTo: ['Do Cardio A the day after Workout A, Cardio B after Workout B and Cardio C after Workout C.', BLOCKS],
      routines: [
        {
          key: 'mh-fat-2-a',
          name: 'Fat Loss 2: Workout A',
          intro: 'Wide-grip deadlifts, bench presses and cable work.',
          items: [
            weekly('1A', 'bbWideDeadlift', FL2_A),
            weekly('1B', 'bbBench', FL2_A),
            weekly('2A', 'cableRow', FL2_A),
            weekly('2B', 'cableDiagonalRaise', FL2_A),
            weekly('3', 'swissRollout', [[3, 12, 30], [3, 10, 30], [3, 12, 30], [3, 10, 30]]),
          ],
        },
        {
          key: 'mh-fat-2-b',
          name: 'Fat Loss 2: Workout B',
          intro: 'Dumbbell squats, decline push-ups and pulldowns.',
          items: [
            weekly('1A', 'dbSquat', FL2_B),
            weekly('1B', 'declinePushup', FL2_B12),
            weekly('2A', 'latPulldown', FL2_B),
            weekly('2B', 'bentArmRaiseRotation', FL2_B12),
            weekly('3', 'sidePlankSingleLeg', [[3, 8, 30], [3, 10, 30], [3, 12, 30], [3, 10, 75]], HOLD_5),
          ],
        },
        {
          key: 'mh-fat-2-c',
          name: 'Fat Loss 2: Workout C',
          intro: 'The same moves as Workout A, heavier for fewer reps.',
          items: [
            weekly('1A', 'bbWideDeadlift', [[3, 8, 60], [3, 8, 60], [4, 6, 60], [3, 8, 60]]),
            weekly('1B', 'bbBench', [[3, 8, 60], [3, 8, 60], [4, 6, 60], [3, 8, 60]]),
            weekly('2A', 'cableRow', [[3, 10, 60], [3, 8, 60], [4, 6, 60], [3, 8, 60]]),
            weekly('2B', 'cableDiagonalRaise', [[3, 10, 60], [3, 8, 60], [4, 6, 60], [3, 8, 60]]),
            weekly('3', 'swissRollout', FL_CORE),
          ],
        },
        {
          key: 'mh-fat-2-cardio-a',
          name: 'Fat Loss 2: Cardio A',
          intro: 'Sprint intervals. Sets by week: 4, 5, 4 + 4, 5 + 5.',
          items: [weekly('Intervals', 'run', sprints([4, 5, 8, 10]), FL_SPRINT)],
        },
        {
          key: 'mh-fat-2-cardio-b',
          name: 'Fat Loss 2: Cardio B',
          intro: 'Sprint intervals. Sets by week: 5, 6, 5 + 5, 6 + 6.',
          items: [weekly('Intervals', 'run', sprints([5, 6, 10, 12]), FL_SPRINT)],
        },
        {
          key: 'mh-fat-2-cardio-c',
          name: 'Fat Loss 2: Cardio C',
          intro: 'Sprint intervals. Sets by week: 4, 5, 4 + 4, 5 + 5.',
          items: [weekly('Intervals', 'run', sprints([4, 5, 8, 10]), FL_SPRINT)],
        },
      ],
    },
    {
      title: 'Phase 3: Weeks 9–12',
      howTo: ['Do Cardio A the day after Workout A, Cardio B after Workout B and Cardio C after Workout C.', BLOCKS],
      routines: [
        {
          key: 'mh-fat-3-a',
          name: 'Fat Loss 3: Workout A',
          intro: 'Squats, incline presses and pulldowns, with shorter rests each week.',
          items: [
            weekly('1A', 'bbSquat', FL3_A),
            weekly('1B', 'dbIncline', FL3_A),
            weekly('2A', 'latPulldownUnderhand', FL3_A),
            weekly('2B', 'dbReverseLunge', FL3_A),
            weekly('3A', 'cableFacePull', FL3_A),
            weekly('3B', 'swissJackknife', FL_CORE),
          ],
        },
        {
          key: 'mh-fat-3-b',
          name: 'Fat Loss 3: Workout B',
          intro: 'Lunges, T push-ups, rows and a rotational chop.',
          items: [
            weekly('1A', 'dbLunge', FL3_BC),
            weekly('1B', 'tPushup', FL3_BC),
            weekly('2A', 'bbRow', FL3_BC),
            weekly('2B', 'inclineY', FL3_BC),
            weekly('3', 'rotationalChop', [[3, 12, 30], [3, 10, 30], [3, 8, 45], [3, 10, 30]]),
          ],
        },
        {
          key: 'mh-fat-3-c',
          name: 'Fat Loss 3: Workout C',
          intro: 'The same moves as Workout A with fewer reps.',
          items: [
            weekly('1A', 'bbSquat', FL3_BC),
            weekly('1B', 'dbIncline', FL3_BC),
            weekly('2A', 'latPulldownUnderhand', FL3_BC),
            weekly('2B', 'dbReverseLunge', FL3_BC),
            weekly('3A', 'cableFacePull', FL3_BC),
            weekly('3B', 'swissJackknife', FL_CORE),
          ],
        },
        {
          key: 'mh-fat-3-cardio-a',
          name: 'Fat Loss 3: Cardio A',
          intro: 'Sprint intervals. Sets by week: 5, 6, 5 + 5, 6 + 6.',
          items: [weekly('Intervals', 'run', sprints([5, 6, 10, 12]), FL_SPRINT)],
        },
        {
          key: 'mh-fat-3-cardio-b',
          name: 'Fat Loss 3: Cardio B',
          intro: 'Sprint intervals. Sets by week: 6, 7, 6 + 6, 5 + 5 + 5.',
          items: [weekly('Intervals', 'run', sprints([6, 7, 12, 15]), FL_SPRINT)],
        },
        {
          key: 'mh-fat-3-cardio-c',
          name: 'Fat Loss 3: Cardio C',
          intro: 'Sprint intervals. Sets by week: 7, 8, 5 + 5, 5.',
          items: [weekly('Intervals', 'run', sprints([7, 8, 10, 5]), FL_SPRINT)],
        },
      ],
    },
  ],
};

const THREE_DAY = 'Do Workouts A, B and C once a week each with a day of rest after each one, for example Monday, Wednesday and Friday.';
const FOUR_DAY =
  'Do Workouts A and B on back-to-back days, rest a day or two, then do C and D on back-to-back days. For example Monday, Tuesday, Thursday and Friday.';

const beachReady: BookProgram = {
  key: 'beach-ready',
  name: 'Beach-Ready',
  meta: '8 weeks · 3 or 4 days a week',
  source: 'By Vince DelMonte · book pages 464–469',
  summary: 'A total-body plan for gaining size by getting strong first. You keep the same weights and do more sets and reps with them every two weeks.',
  howTo: [
    'In Phase 1, start each exercise with the heaviest weight that lets you finish every set and rep. Keep that same weight in Phases 2, 3 and 4.',
    'Swap in a similar exercise if you need to, such as a dumbbell bench press for the barbell one.',
    'Every set should be a challenge. If 30 Swiss-ball crunches feel easy, hold a weight plate on your chest.',
  ],
  phases: [
    {
      title: 'Phase 1: Weeks 1–2',
      howTo: [THREE_DAY],
      routines: [
        {
          key: 'mh-beach-1-a',
          name: 'Beach-Ready 1: Workout A',
          intro: 'Heavy squats, bench presses and rows.',
          items: [
            item('1', 'bbSquat', 4, 4, LONG),
            item('2A', 'bbBench', 4, 4, 90),
            item('2B', 'bbRow', 4, 4, 90),
            item('3A', 'dbShrug', 4, 4, 30),
            item('3B', 'bbCalf', 4, 4, 30),
          ],
        },
        {
          key: 'mh-beach-1-b',
          name: 'Beach-Ready 1: Workout B',
          intro: 'Higher-rep legs, dips and chin-ups.',
          items: [
            item('1A', 'dbLunge', 4, '12-15', 90),
            item('1B', 'bbSldl', 4, '12-15', 90),
            item('2A', 'dip', 4, 'AMAP', 30),
            item('2B', 'chinup', 4, 'AMAP', 30),
            item('3', 'swissCrunch', 3, 30, 60),
          ],
        },
        {
          key: 'mh-beach-1-c',
          name: 'Beach-Ready 1: Workout C',
          intro: 'Heavy deadlifts, shoulder presses and wide-grip pull-ups.',
          items: [
            item('1', 'bbDeadlift', 4, 4, LONG),
            item('2A', 'dbPress', 4, 4, 90),
            item('2B', 'pullupWide', 4, 4, 90),
            item('3A', 'bbShrug', 2, 20, 30),
            item('3B', 'bbCalf', 2, 20, 30),
          ],
        },
      ],
    },
    {
      title: 'Phase 2: Weeks 3–4',
      howTo: [FOUR_DAY],
      routines: [
        {
          key: 'mh-beach-2-a',
          name: 'Beach-Ready 2: Workout A',
          intro: '5 × 5 squats, straight-leg deadlifts and curls.',
          items: [
            item('1', 'bbSquat', 5, 5, LONG),
            item('2', 'bbSldl', 5, 5, LONG),
            item('3', 'bbCurl', 5, 5, LONG),
            item('4A', 'bbShrug', 3, 30, 30),
            item('4B', 'bbCalf', 3, 30, 30),
          ],
        },
        {
          key: 'mh-beach-2-b',
          name: 'Beach-Ready 2: Workout B',
          intro: '5 × 5 bench presses, rows and shoulder presses.',
          items: [
            item('1A', 'dbBench', 5, 5, 90),
            item('1B', 'bbRow', 5, 5, 90),
            item('2', 'dbPress', 5, 5, LONG),
            item('3', 'swissCrunch', 3, 30, 60),
          ],
        },
        {
          key: 'mh-beach-2-c',
          name: 'Beach-Ready 2: Workout C',
          intro: '5 × 5 deadlifts, lunges and close-grip bench presses.',
          items: [
            item('1', 'bbDeadlift', 5, 5, LONG),
            item('2', 'dbLunge', 5, 5, LONG),
            item('3', 'bbCloseBench', 5, 5, LONG),
            item('4A', 'bbShrug', 3, 30, 30),
            item('4B', 'bbCalf', 3, 30, 30),
          ],
        },
        {
          key: 'mh-beach-2-d',
          name: 'Beach-Ready 2: Workout D',
          intro: '5 × 5 incline presses, cable rows and shoulder presses.',
          items: [
            item('1A', 'dbIncline', 5, 5, 90),
            item('1B', 'cableRow', 5, 5, 90),
            item('2', 'dbPress', 5, 5, LONG),
            item('3', 'swissCrunch', 3, 30, 60),
          ],
        },
      ],
    },
    {
      title: 'Phase 3: Weeks 5–6',
      howTo: [THREE_DAY],
      routines: [
        {
          key: 'mh-beach-3-a',
          name: 'Beach-Ready 3: Workout A',
          intro: '6 × 6 squats, bench presses and rows.',
          items: [
            item('1', 'bbSquat', 6, 6, LONG),
            item('2A', 'bbBench', 6, 6, 90),
            item('2B', 'bbRow', 6, 6, 90),
            item('3A', 'lateralRaise', 3, 15, 30),
            item('3B', 'bbCalf', 3, 15, 30),
          ],
        },
        {
          key: 'mh-beach-3-b',
          name: 'Beach-Ready 3: Workout B',
          intro: 'Lunges and straight-leg deadlifts, then dips and chin-ups.',
          items: [
            item('1A', 'dbLunge', 4, '8-12', 90),
            item('1B', 'bbSldl', 4, '8-12', 90),
            item('2A', 'dip', 4, 'AMAP', 30),
            item('2B', 'chinup', 4, 'AMAP', 30),
            item('3', 'swissCrunch', 3, 30, 60),
          ],
        },
        {
          key: 'mh-beach-3-c',
          name: 'Beach-Ready 3: Workout C',
          intro: '6 × 6 deadlifts, shoulder presses and wide-grip pull-ups.',
          items: [
            item('1', 'bbDeadlift', 6, 6, LONG),
            item('2A', 'dbPress', 6, 6, 90),
            item('2B', 'pullupWide', 6, 6, 90),
            item('3A', 'bbShrug', 3, 15, 30),
            item('3B', 'bbCalf', 3, 15, 30),
          ],
        },
      ],
    },
    {
      title: 'Phase 4: Weeks 7–8',
      howTo: [FOUR_DAY],
      routines: [
        {
          key: 'mh-beach-4-a',
          name: 'Beach-Ready 4: Workout A',
          intro: '7 × 7 squats, straight-leg deadlifts and curls.',
          items: [
            item('1', 'bbSquat', 7, 7, LONG),
            item('2', 'bbSldl', 7, 7, LONG),
            item('3', 'bbCurl', 7, 7, LONG),
            item('4A', 'bbShrug', 3, 30, 30),
            item('4B', 'bbCalf', 3, 30, 30),
          ],
        },
        {
          key: 'mh-beach-4-b',
          name: 'Beach-Ready 4: Workout B',
          intro: '7 × 7 bench presses, rows and shoulder presses.',
          items: [
            item('1A', 'dbBench', 7, 7, 90),
            item('1B', 'bbRow', 7, 7, 90),
            item('2', 'dbPress', 7, 7, LONG),
            item('3', 'swissCrunch', 3, 30, 60),
          ],
        },
        {
          key: 'mh-beach-4-c',
          name: 'Beach-Ready 4: Workout C',
          intro: '7 × 7 deadlifts, lunges and close-grip bench presses.',
          items: [
            item('1', 'bbDeadlift', 7, 7, LONG),
            item('2', 'dbLunge', 7, 7, LONG),
            item('3', 'bbCloseBench', 7, 7, LONG),
            item('4A', 'bbShrug', 3, 30, 30),
            item('4B', 'bbCalf', 3, 30, 30),
          ],
        },
        {
          key: 'mh-beach-4-d',
          name: 'Beach-Ready 4: Workout D',
          intro: '7 × 7 incline presses, cable rows and barbell shoulder presses.',
          items: [
            item('1A', 'dbIncline', 7, 7, 90),
            item('1B', 'cableRow', 7, 7, 90),
            item('2', 'bbPress', 7, 7, LONG),
            item('3', 'swissCrunch', 2, 20, 60),
          ],
        },
      ],
    },
  ],
};

const HUNDRED = 'As fast as you can, breaking whenever you need to. Write your total time in the notes and beat it next time';

const wedding: BookProgram = {
  key: 'wedding',
  name: 'Wedding Workout',
  meta: '8 weeks · 3 days + jump rope',
  source: 'By John Alvino · book pages 470–473',
  summary: 'Get in shape for the big day (or any other). Eight weeks aimed at broader shoulders and a leaner waist.',
  howTo: [THREE_DAY, 'Do the jump-rope session twice a week, on days without weights.'],
  phases: [
    {
      title: 'Phase 1: Weeks 1–4',
      routines: [
        {
          key: 'mh-wed-1-a',
          name: 'Wedding 1: Workout A',
          intro: 'A six-move circuit with 45 seconds between exercises.',
          items: [
            item('1A', 'pushup', 4, 'AMAP', 45),
            item('1B', 'invertedRow', 4, 'AMAP', 45),
            item('1C', 'dbSplitSquat', 4, '12-15', 45),
            item('1D', 'swissLegCurl', 4, '15-20', 45),
            item('1E', 'birdDog', 4, '8-10', 45, 'Hold each rep for 5 seconds, then switch arm and leg'),
            item('1F', 'jumpingJacks', 4, '30-50', 45),
          ],
        },
        {
          key: 'mh-wed-1-b',
          name: 'Wedding 1: Workout B',
          intro: 'Another six-move circuit, with swings and negative chin-ups.',
          items: [
            item('1A', 'dbStepUp', 4, '12-15', 45),
            item('1B', 'dbSwing', 4, '12-15', 45, 'A kettlebell works too'),
            item('1C', 'floorInvertedPress', 4, 'AMAP', 45),
            item('1D', 'negativeChinup', 4, 'AMAP', 45, 'Stop the set when you can’t lower that slowly'),
            item('1E', 'plank', 4, '10-12', 45, HOLD_1),
            item('1F', 'mountainClimber', 4, '30-50', 45, 'Go fast, switching both legs at the same time'),
          ],
        },
        {
          key: 'mh-wed-1-c',
          name: 'Wedding 1: Workout C',
          intro: 'Heavy 5 × 5 pairs, then 100 squat thrusts against the clock.',
          items: [
            item('1A', 'dbPress', 5, 5, 60),
            item('1B', 'dbRowKneeling', 5, 5, 60),
            item('2A', 'singleLegSquat', 5, 5, 60),
            item('2B', 'dbSwing', 5, 5, 60, 'A kettlebell works too'),
            item('3', 'squatThrust', 1, 100, 0, HUNDRED, '100 for time'),
          ],
        },
        {
          key: 'mh-wed-1-rope',
          name: 'Wedding 1: Jump Rope',
          intro: 'As many turns of the rope as you can in 15 minutes.',
          items: [item('Cardio', 'jumpRope', 1, '900s', 0, 'Write the number of turns in the notes and beat it next time')],
        },
      ],
    },
    {
      title: 'Phase 2: Weeks 5–8',
      routines: [
        {
          key: 'mh-wed-2-a',
          name: 'Wedding 2: Workout A',
          intro: 'A fast circuit: 10 seconds between exercises, 1 minute between rounds.',
          items: [
            item('1A', 'explosivePushup', 5, 'AMAP', 10),
            item('1B', 'elevatedInvertedRow', 5, 'AMAP', 10),
            item('1C', 'dbReverseLunge', 5, '12-15', 10),
            item('1D', 'swissLegCurlSingle', 5, '15-20', 10),
            item('1E', 'widePlankLift', 5, '8-10', 10, 'Hold each rep for 5 seconds, then switch arm and leg'),
            item('1F', 'highBoxJump', 5, 30, 60),
          ],
        },
        {
          key: 'mh-wed-2-b',
          name: 'Wedding 2: Workout B',
          intro: 'A second fast circuit: 10 seconds between exercises, 1 minute between rounds.',
          items: [
            item('1A', 'floorInvertedPress', 5, 'AMAP', 10),
            item('1B', 'chinup', 5, 'AMAP', 10),
            item('1C', 'bbStepUp', 5, '12-15', 10),
            item('1D', 'dbHangPull', 5, '12-15', 10),
            item('1E', 'bbRollout', 5, '12-20', 10),
            item('1F', 'squatThrust', 5, '30-50', 60),
          ],
        },
        {
          key: 'mh-wed-2-c',
          name: 'Wedding 2: Workout C',
          intro: 'Heavy 5 × 5 pairs, then 100 squat thrusts against the clock.',
          items: [
            item('1A', 'dbSinglePress', 5, 5, 60),
            item('1B', 'pullup', 5, 5, 60),
            item('2A', 'pistol', 5, 5, 60),
            item('2B', 'dbSnatch', 5, 5, 60, 'A kettlebell works too'),
            item('3', 'squatThrust', 1, 100, 0, HUNDRED, '100 for time'),
          ],
        },
        {
          key: 'mh-wed-2-rope',
          name: 'Wedding 2: Jump Rope',
          intro: 'A jump-rope countdown against the clock.',
          items: [
            item(
              'Cardio',
              'jumpRope',
              1,
              1100,
              0,
              '100 turns forward and 100 backward, then 90 and 90, 80 and 80, down to 10 and 10. Write your time in the notes and beat it next time',
              '100 → 10, both ways',
            ),
          ],
        },
      ],
    },
  ],
};

const JUMP_PREP = [
  item('1', 'hipFlexorStretch', 1, '30s', 0, 'Each side'),
  item('2', 'reverseHipRaise', 2, 15, 60),
  item('3', 'jumpRope', 3, '60s', 60),
];
const HARDER_CURL = 'Too easy? Do the single-leg version';

const verticalJump: BookProgram = {
  key: 'vertical-jump',
  name: 'Vertical Jump',
  meta: '8 weeks · 3 days a week',
  source: 'By Kelly Baggett · book pages 474–475',
  summary: 'Squats and deadlifts build the muscles you jump with, then box and depth jumps teach them to fire faster. The book’s promise is 4 to 10 extra inches.',
  howTo: ['Train three days a week with at least a day of rest after each session.'],
  phases: [
    {
      title: 'Phase 1: Weeks 1–4',
      howTo: ['Alternate Workouts A and B: A-B-A one week, B-A-B the next.'],
      routines: [
        {
          key: 'mh-jump-1-a',
          name: 'Vertical Jump 1: Workout A',
          intro: 'One heavy set of deadlifts, then split squats and calves.',
          items: [
            ...JUMP_PREP,
            item('4', 'bbDeadlift', 1, 5, 180),
            item('5', 'dbBulgarian', 2, 8, 180),
            item('6', 'bbCalf', 3, 20, 90),
          ],
        },
        {
          key: 'mh-jump-1-b',
          name: 'Vertical Jump 1: Workout B',
          intro: 'Heavy squats, hamstrings and calves.',
          items: [
            ...JUMP_PREP,
            item('4', 'bbSquat', 3, 5, 180),
            item('5', 'swissLegCurl', 3, 8, 90, HARDER_CURL),
            item('6', 'bbCalf', 3, 20, 90),
          ],
        },
      ],
    },
    {
      title: 'Phase 2: Weeks 5–8',
      howTo: ['Every week, do Workout A on the first and third days and Workout B in the middle, for example A on Monday and Friday and B on Wednesday.'],
      routines: [
        {
          key: 'mh-jump-2-a',
          name: 'Vertical Jump 2: Workout A',
          intro: 'Depth jumps and barbell jump squats.',
          items: [...JUMP_PREP, item('4', 'depthJump', 6, 3, 60), item('5', 'bbJumpSquat', 4, 8, 90)],
        },
        {
          key: 'mh-jump-2-b',
          name: 'Vertical Jump 2: Workout B',
          intro: 'Depth jumps, heavy squats and hamstrings.',
          items: [
            ...JUMP_PREP,
            item('4', 'depthJump', 6, 3, 60),
            item('5', 'bbSquat', 3, 5, 180),
            item('6', 'swissLegCurl', 3, 8, 90, HARDER_CURL),
          ],
        },
      ],
    },
  ],
};

const scrawny: BookProgram = {
  key: 'scrawny-to-brawny',
  name: 'Scrawny to Brawny',
  meta: '3 workouts · 3 days a week',
  source: 'By Zach Even-Esh · book pages 476–477',
  summary: 'Old-school muscle building: basic lifts, heavy weights and hard work.',
  howTo: [
    THREE_DAY,
    'An arrow means a pyramid. For 10→5, start with 10 reps, then add weight and do fewer reps each set. Do the last one or two sets with the heaviest weight you can lift 5 times.',
  ],
  phases: [
    {
      title: 'Workouts',
      routines: [
        {
          key: 'mh-brawny-a',
          name: 'Scrawny to Brawny: Workout A',
          intro: 'Snatches, shoulders, arms and a core finisher.',
          items: [
            item('1', 'dbSnatch', 3, '10>5', 60),
            item('2', 'rearLateral', 3, 10, 30),
            item('3', 'lateralRaise', 3, 10, 30),
            item('4A', 'bbCurl', 3, '6-10', 0),
            item('4B', 'dip', 3, 'AMAP', 0),
            item('5', 'wristCurl', 2, 'AMAP', 30),
            item('6A', 'swissJackknife', 1, 15, 0),
            item('6B', 'mbVup', 1, 15, 0),
            item('6C', 'plank', 1, '30s', 0),
            item('6D', 'sidePlank', 1, '30s', 0),
          ],
        },
        {
          key: 'mh-brawny-b',
          name: 'Scrawny to Brawny: Workout B',
          intro: 'Leg day: squats, deadlifts and walking lunges.',
          items: [
            item('1', 'bbSquat', 5, '10>5', 90),
            item('2', 'bbDeadlift', 3, 3, 90),
            item('3', 'dbWalkingLunge', 2, 20, 90, 'Every step counts as a rep, so 10 per leg'),
            item('4', 'dbSwing', 2, 10, 60),
            item('5', 'dbSingleLegCalf', 3, '10-20', 0),
          ],
        },
        {
          key: 'mh-brawny-c',
          name: 'Scrawny to Brawny: Workout C',
          intro: 'Bench presses, pull-ups, rows and shrugs in supersets, then core.',
          items: [
            item('1A', 'bbBench', 5, '10>3', 0),
            item('1B', 'pullup', 5, 'AMAP', 0),
            item('2A', 'dbIncline', 3, '10>5', 0),
            item('2B', 'dbRowKneeling', 5, '12>6', 0),
            item('3A', 'bbShrug', 3, '15>10', 0),
            item('3B', 'pushup', 3, 'AMAP', 0),
            item('4A', 'bbRollout', 1, 10, 0),
            item('4B', 'weightedSitup', 1, 15, 0),
            item('4C', 'swissJackknife', 1, 15, 0),
            item('4D', 'crunch', 1, 'AMAP', 0),
          ],
        },
      ],
    },
  ],
};

const flat = (sets: number, reps: number, rest: number): Weeks => [[sets, reps, rest], [sets, reps, rest], [sets, reps, rest]];
const SP_MAIN: Weeks = [[2, 8, 60], [3, 8, 60], [3, 8, 60]];
const SP_HOLD: Weeks = [[2, '30s', 30], [2, '40s', 30], [2, '50s', 30]];
const SP_CORE: Weeks = [[2, 12, 60], [2, 14, 60], [2, 16, 60]];
const SP_ROLL: Weeks = [[2, 20, 60], [2, 30, 60], [2, 40, 60]];
const SP_BUILD: Weeks = [[2, 10, 60], [2, 12, 60], [2, 14, 60]];
const SP_YTWL: Weeks = [[2, 8, 60], [2, 10, 60], [2, 12, 60]];
const SP_SLIDE: Weeks = [[2, 10, 0], [2, 12, 0], [2, 14, 0]];

const sports: BookProgram = {
  key: 'sports',
  name: 'Sports Workout',
  meta: '3 weeks · 4 days a week',
  source: 'By Mike Boyle · book pages 478–480',
  summary: 'Train like an athlete: explosive swings, single-leg strength and core stability. The targets step up each week, so pick your week on the routine before you start.',
  howTo: [FOUR_DAY],
  phases: [
    {
      title: 'Workouts',
      routines: [
        {
          key: 'mh-sport-a',
          name: 'Sports: Workout A',
          intro: 'Swings, chin-ups, single-leg squats and rows.',
          items: [
            weekly('1A', 'kbSwing', flat(3, 10, 60)),
            weekly('1B', 'cableCorePress', SP_CORE),
            weekly('2A', 'chinup', SP_MAIN),
            weekly('2B', 'singleLegSquat', SP_MAIN),
            weekly('2C', 'sidePlank', SP_HOLD),
            weekly('3A', 'dbRow', flat(2, 8, 30)),
            weekly('3B', 'bbSingleLegSldl', flat(2, 8, 30)),
            weekly('3C', 'cableFacePull', flat(2, 8, 30)),
            weekly('3D', 'reverseChop', flat(2, 8, 30)),
          ],
        },
        {
          key: 'mh-sport-b',
          name: 'Sports: Workout B',
          intro: 'Bench presses, curls to press and shoulder health.',
          items: [
            weekly('1A', 'dbBench', SP_MAIN),
            weekly('1B', 'swissRollout', SP_ROLL),
            weekly('2A', 'hammerCurlPress', flat(2, 8, 60)),
            weekly('2B', 'wallSlide', SP_SLIDE),
            weekly('2C', 'plank', SP_HOLD),
            weekly('3A', 'mountainClimber', SP_BUILD),
            weekly('3B', 'inclineYtwl', SP_YTWL),
            weekly('3C', 'cableHipAdduction', SP_BUILD),
          ],
        },
        {
          key: 'mh-sport-c',
          name: 'Sports: Workout C',
          intro: 'Heavier swings, inverted rows, pulldowns and lunges.',
          items: [
            weekly('1A', 'kbSwing', flat(3, 5, 60)),
            weekly('1B', 'cableCorePress', SP_CORE),
            weekly('2A', 'singleLegSquat', SP_MAIN),
            weekly('2B', 'invertedRow', [[2, 15, 60], [3, 15, 60], [3, 15, 60]]),
            weekly('2C', 'sidePlank', SP_HOLD),
            weekly('3A', 'latPulldown', flat(2, 15, 30)),
            weekly('3B', 'dbLunge', [[2, 8, 30], [2, 12, 30], [2, 15, 30]]),
            weekly('3C', 'swissLegCurl', [[2, 8, 30], [2, 10, 30], [2, 12, 30]]),
            weekly('3D', 'chop', flat(2, 8, 30)),
          ],
        },
        {
          key: 'mh-sport-d',
          name: 'Sports: Workout D',
          intro: 'Close-grip bench presses, shoulders and core.',
          items: [
            weekly('1A', 'bbCloseBench', SP_MAIN),
            weekly('1B', 'swissRollout', SP_ROLL),
            weekly('2A', 'comboRaise', flat(2, 10, 60)),
            weekly('2B', 'wallSlide', SP_SLIDE),
            weekly('2C', 'plank', SP_HOLD),
            weekly('3A', 'mountainClimber', SP_BUILD),
            weekly('3B', 'inclineYtwl', SP_YTWL),
            weekly('3C', 'cableHipAdduction', SP_BUILD),
            weekly('3D', 'cableCorePress', flat(2, 8, 60)),
          ],
        },
      ],
    },
  ],
};

const threeExercise: BookProgram = {
  key: 'three-exercise',
  name: 'Three-Exercise Workouts',
  meta: '1 circuit · 3 days a week',
  source: 'By Bill Hartman · book page 481',
  summary: 'One big lower-body lift, one big pull and one big push: the most muscle worked in the least time.',
  howTo: [
    'Do the three exercises as a circuit, resting 75 seconds after the first and second and 60 seconds after the third.',
    'Do 4 or 5 circuits, three days a week, with at least a day of rest between sessions.',
    'You choose the exercises, one from each list. These routines are two ready-made picks: duplicate one and edit it to swap in others.',
    'Lower body: barbell or dumbbell squat, barbell front squat, goblet squat, barbell or dumbbell deadlift, barbell or dumbbell split squat.',
    'Pull: chin-up, pull-up, mixed-grip chin-up, barbell, dumbbell or cable row, lat pulldown, 30-degree lat pulldown.',
    'Push: barbell or dumbbell shoulder press, barbell push press, barbell or dumbbell bench press (flat or incline), weighted push-up.',
  ],
  phases: [
    {
      title: 'Ready-made picks',
      routines: [
        {
          key: 'mh-three-barbell',
          name: 'Three-Exercise: Barbell',
          intro: 'Squat, row and bench press with a barbell.',
          items: [
            item('1A', 'bbSquat', '4-5', '6-8', 75),
            item('1B', 'bbRow', '4-5', '6-8', 75),
            item('1C', 'bbBench', '4-5', '6-8', 60),
          ],
        },
        {
          key: 'mh-three-dumbbell',
          name: 'Three-Exercise: Dumbbell',
          intro: 'Split squat, row and shoulder press with dumbbells.',
          items: [
            item('1A', 'dbSplitSquat', '4-5', '6-8', 75),
            item('1B', 'dbRow', '4-5', '6-8', 75),
            item('1C', 'dbPress', '4-5', '6-8', 60),
          ],
        },
      ],
    },
  ],
};

const bigBench: BookProgram = {
  key: 'big-bench',
  name: 'Big Bench Press',
  meta: '8 weeks · 2 days a week',
  source: 'By Dave Tate · book pages 482–483',
  summary:
    'A powerlifter’s plan for a bigger bench. One day a week you press light weights fast to get through your sticking point, and on the other you work up to a single heavy rep. The book expects 20 to 50 lb on your max in 8 weeks.',
  howTo: [
    'Do each workout once a week with at least 3 days between them, for example Speed on Monday and Max Effort on Friday.',
    'Use a day in between for a lower-body workout.',
  ],
  phases: [
    {
      title: 'Workouts',
      routines: [
        {
          key: 'mh-bench-speed',
          name: 'Big Bench: Speed',
          intro: 'Light, fast bench presses, then triceps, back and shoulders.',
          items: [
            item('1', 'bbBench', 9, 3, 45, 'Use about half your 1-rep max and press as fast as you can, each set in about 3½ seconds. Change your grip every three sets: hands about 16, 20, then 24 inches apart'),
            item('2', 'bbCloseBench', '2-3', 5, LONG),
            item('3', 'ezLyingTriceps', 3, 8, 60),
            item('4', 'bbRow', 5, 5, 120),
            item('5', 'dbPress', 3, 8, 60),
            item('6', 'ezReverseCurl', 1, 10, 0),
          ],
        },
        {
          key: 'mh-bench-max',
          name: 'Big Bench: Max Effort',
          intro: 'Work up to a 1-rep max on a bench press variation, then assistance work. Always use a spotter.',
          items: [
            item(
              '1',
              'bbPinPress',
              6,
              3,
              45,
              'Pick a pin press, floor press or towel/board press (p. 48) and switch every 2 weeks. Start with 3 reps of the empty bar and add 20–40 lb (10–20 kg) a set. When 3 reps get hard, do singles and rest 2 minutes until you reach the most you can lift once',
              'Triples, then a 1-rep max',
            ),
            item('2', 'dbLyingTriceps', 5, 10, MED),
            item('3', 'tricepsPressdown', 5, 10, MED),
            item('4', 'dbRow', 5, 10, MED),
            item('5', 'frontRaise', 5, 10, MED),
          ],
        },
      ],
    },
  ],
};

const COUPLES_WARMUP = [warmup('jumpingJacks', 15), warmup('prisonerSquat', 10), warmup('pushup', 8)];
const circuit = (label: string, move: Move, reps: Reps, minutes: number, cue?: string) =>
  item(label, move, 3, reps, 0, cue, `${typeof reps === 'number' ? `${reps} reps` : `${parseInt(reps, 10)} s`}, ${minutes}-min circuit`);
const addOn = (key: string, name: string, moves: Move[]): BookRoutine => ({
  key,
  name,
  intro: 'An optional 4-minute finisher: 20 seconds of work, 10 seconds of rest, twice through all four moves.',
  items: moves.map((m, i) => item(`1${'ABCD'[i]}`, m, 2, '20s', 10)),
});

const couples: BookProgram = {
  key: 'couples',
  name: 'Couples Workout',
  meta: '10-minute workouts · 3 days + cardio',
  source: 'By Ed Scow · book pages 484–489',
  summary:
    'A fat-burning plan for two. Do the circuits side by side or, if you share equipment, follow the leader: one starts an exercise as the other finishes it. It works alone too.',
  howTo: [
    THREE_DAY,
    'Warm up first, then do as many rounds of the circuit as you can in the time given, moving straight from one exercise to the next. Three sets are set up for you: tap Add set for every extra round.',
    'Got time left? Finish with one of the 4-minute add-ons.',
    'Do the 16-minute cardio twice a week on days in between, or straight after two of the weights sessions.',
  ],
  phases: [
    {
      title: 'Weights',
      routines: [
        {
          key: 'mh-couples-a',
          name: 'Couples: Workout A',
          intro: 'An 8-minute dumbbell circuit, then 2 minutes of squat thrusts.',
          items: [
            ...COUPLES_WARMUP,
            circuit('1A', 'dbIncline', 8, 8),
            circuit('1B', 'dbRow', 8, 8),
            circuit('1C', 'dbSwing', 8, 8),
            item('2', 'squatThrust', 4, '20s', 10, 'As many as you can in 20 seconds, rest 10, for 2 minutes'),
          ],
        },
        {
          key: 'mh-couples-b',
          name: 'Couples: Workout B',
          intro: 'A 10-minute, five-move circuit.',
          items: [
            ...COUPLES_WARMUP,
            circuit('1A', 'dbThruster', 8, 10),
            circuit('1B', 'rearLateral', 8, 10),
            circuit('1C', 'pushup', 12, 10),
            circuit('1D', 'dbReverseLunge', 8, 10),
            circuit('1E', 'mountainClimber', '30s', 10),
          ],
        },
        {
          key: 'mh-couples-c',
          name: 'Couples: Workout C',
          intro: 'A 10-minute, five-move circuit.',
          items: [
            ...COUPLES_WARMUP,
            circuit('1A', 'dbRowElbowsOut', 10, 10),
            circuit('1B', 'dbIncline', 10, 10),
            circuit('1C', 'squatThrust', 8, 10),
            circuit('1D', 'dbPushPress', 10, 10),
            circuit('1E', 'dbSwing', 12, 10),
          ],
        },
      ],
    },
    {
      title: '4-minute add-ons',
      howTo: ['Do one after a weights session. The book lists 1–3 for men and 4–6 for women, but anyone can do any of them.'],
      routines: [
        addOn('mh-couples-add-1', 'Add-On 1: Arms and Core', ['dbCurl', 'squatThrust', 'dbLyingTriceps', 'squatThrust']),
        addOn('mh-couples-add-2', 'Add-On 2: Hips, Arms and Core', ['closePushup', 'dbSwing', 'hammerCurlPress', 'dbSwing']),
        addOn('mh-couples-add-3', 'Add-On 3: Arms and Core', ['swissJackknife', 'hammerCurl', 'swissJackknife', 'dbLyingTriceps']),
        addOn('mh-couples-add-4', 'Add-On 4: Hips, Triceps and Core', ['hipRaiseBall', 'mountainClimber', 'dbLyingTriceps', 'mountainClimber']),
        addOn('mh-couples-add-5', 'Add-On 5: Hips, Thighs and Core', ['swissJackknife', 'swissLegCurl', 'swissJackknife', 'splitJump']),
        addOn('mh-couples-add-6', 'Add-On 6: Hips, Thighs, Shoulders and Arms', ['dbSquat', 'dbSwing', 'hammerCurlPress', 'dbSwing']),
      ],
    },
    {
      title: 'Cardio',
      routines: [
        {
          key: 'mh-couples-cardio',
          name: 'Couples: 16-Minute Cardio',
          intro: 'Six short intervals with an easy start and finish.',
          items: [
            item('Warm-up', 'run', 1, '240s', 0, 'Easy, about 30% effort'),
            item('Intervals', 'run', 6, '30s', 60, 'About 80% effort for 30 seconds, then 60 seconds at 40%'),
            item('Cool-down', 'run', 1, '180s', 0, 'Back to about 30% effort'),
          ],
        },
      ],
    },
  ],
};

const bodyweight: BookProgram = {
  key: 'bodyweight',
  name: 'Bodyweight Workouts',
  meta: '3 workouts · no equipment',
  source: 'Book pages 490–491',
  summary: 'Three simple workouts that build muscle and burn fat anywhere, with no gym and no equipment.',
  howTo: ['Too hard? Swap in an easier version of the move so you can get all the reps. Too easy? Use a harder one.'],
  phases: [
    {
      title: 'Workouts',
      routines: [
        {
          key: 'mh-body-1',
          name: 'Bodyweight: Workout 1',
          intro: 'Split squats, push-ups, hip raises and core.',
          items: [
            item('1', 'bwBulgarian', 3, '10-12', 60),
            item('2A', 'pushup', 3, '12-15', 60),
            item('2B', 'hipRaise', 3, '12-15', 60),
            item('3A', 'sidePlank', 3, '30s', 30),
            item('3B', 'floorYti', 3, 10, 30, '10 reps of each letter'),
          ],
        },
        {
          key: 'mh-body-2',
          name: 'Bodyweight: Workout 2',
          intro: 'Explosive squats and push-ups, then hips, shoulders and back.',
          items: [
            item('1', 'isoJumpSquat', 4, '6-8', 60),
            item('2A', 'isoPushup', 3, '6-8', 60),
            item('2B', 'singleLegHipRaise', 3, '12-15', 60),
            item('3A', 'invertedPress', 3, 'AMAP', 60),
            item('3B', 'proneCobra', 2, '60s', 60),
          ],
        },
        {
          key: 'mh-body-3',
          name: 'Bodyweight: Workout 3',
          intro: 'An eight-move circuit with no rest. Do two rounds the first time and work up to five.',
          items: [
            item('1A', 'jumpingJacks', 2, '30s', 0, undefined, '2–5 × 30 s'),
            item('1B', 'prisonerSquat', 2, 20, 0, undefined, '2–5 × 20'),
            item('1C', 'closePushup', 2, 20, 0, undefined, '2–5 × 20'),
            item('1D', 'walkingLunge', 2, 12, 0, undefined, '2–5 × 12'),
            item('1E', 'mountainClimber', 2, 10, 0, undefined, '2–5 × 10'),
            item('1F', 'invertedHamstring', 2, 8, 0, undefined, '2–5 × 8'),
            item('1G', 'tPushup', 2, 8, 0, undefined, '2–5 × 8'),
            item('1H', 'runInPlace', 2, '30s', 0, undefined, '2–5 × 30 s'),
          ],
        },
      ],
    },
  ],
};

const SPARTACUS: Move[] = [
  'gobletSquat',
  'mountainClimber',
  'dbSwing',
  'tPushup',
  'splitJump',
  'dbRow',
  'dbSideLungeTouch',
  'pushupPositionRow',
  'dbLungeRotation',
  'dbPushPress',
];

const spartacus: BookProgram = {
  key: 'spartacus',
  name: 'Spartacus Workout',
  meta: '1 circuit · 3 days a week',
  source: 'By Rachel Cosgrove · book pages 496–497',
  summary: 'The circuit created for the cast of the TV show Spartacus: ten stations that burn fat and build your chest, arms and abs while your fitness soars.',
  howTo: [
    'Do it three days a week, either as your main workout or as cardio on the days between weights sessions.',
    'Warm up for 5 to 10 minutes first.',
    'At each station, do as many reps as you can in 60 seconds, then take 15 seconds to get to the next.',
    'Rest 2 minutes after all ten stations, then repeat the whole circuit two more times.',
    'Can’t last the full minute? Rest a few seconds and carry on until time is up.',
  ],
  phases: [
    {
      title: 'Workout',
      routines: [
        {
          key: 'mh-spartacus',
          name: 'Spartacus Workout',
          intro: 'Ten 60-second stations, three times through.',
          items: SPARTACUS.map((m, i) => item(`Station ${i + 1}`, m, 3, '60s', i === SPARTACUS.length - 1 ? 120 : 15)),
        },
      ],
    },
  ],
};

export const BOOK_PROGRAMS: BookProgram[] = [
  fifteen,
  backInShape,
  crowdedGym,
  fatLoss,
  beachReady,
  wedding,
  verticalJump,
  scrawny,
  sports,
  threeExercise,
  bigBench,
  couples,
  bodyweight,
  spartacus,
];

export function bookProgram(key: string) {
  return BOOK_PROGRAMS.find((p) => p.key === key);
}

/** Every routine key in a program, in order. */
export function bookRoutineKeys(p: BookProgram) {
  return p.phases.flatMap((phase) => phase.routines.map((r) => r.key));
}

// ---------- Routines to seed ----------

/** The routine's own instructions, so it can be followed (or duplicated) on its own. */
function routineNotes(p: BookProgram, phase: BookPhase, r: BookRoutine) {
  const bullets = [...p.howTo, ...(phase.howTo ?? [])];
  if (r.items.some((it) => /^\d+[B-Z]$/.test(it.label ?? ''))) {
    bullets.push(
      'Exercises that share a number (1A, 1B) go together: do one set of each in turn, resting as listed, until all their sets are done. Then move on to the next number.',
    );
  }
  if (r.items.some((it) => it.scheme?.includes('AMAP'))) {
    bullets.push('AMAP means as many reps as you can with good form.');
  }
  return [r.intro, ...bullets.map((b) => `• ${b}`)].join('\n');
}

export const BOOK_ROUTINES: StarterRoutine[] = BOOK_PROGRAMS.flatMap((p) =>
  p.phases.flatMap((phase) =>
    phase.routines.map((r) => ({
      key: r.key,
      name: r.name,
      notes: routineNotes(p, phase, r),
      level: null,
      items: r.items,
      since: SINCE,
    })),
  ),
);
