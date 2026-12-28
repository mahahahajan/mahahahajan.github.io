export type SpriteStateId = 'coffee' | 'work' | 'workout' | 'reading' | 'game' | 'sleep';

export type NightPreviewId = 'night-desk' | 'night-chair' | 'night-stoop';

export type SpriteSelection = 'auto' | SpriteStateId | NightPreviewId;

export interface SpriteSheetSpec {
  src: string;
  frames: number;
  frameW: number;
  frameH: number;
  durationMs: number;
}

export interface SpriteTimelineStep {
  src: string;
  durationMs: number;
}

export interface SpriteStateDef {
  id: SpriteStateId | NightPreviewId;
  label: string;
  src: string;
  alt: string;
  motion: SpriteStateId;
  sheet?: SpriteSheetSpec;
  timeline?: ReadonlyArray<SpriteTimelineStep>;
  overlays?: {
    blink?: string;
    action?: string;
  };
  placeholder?: boolean;
}

export const FALLBACK_SPRITE_SRC = '/img/avatar-full.png';

export const SPRITE_STATES: Record<SpriteStateId | NightPreviewId, SpriteStateDef> = {
  coffee: {
    id: 'coffee',
    label: 'Morning',
    src: '/img/sprite/coffee.png',
    alt: 'Pixel art Pulkit yawning and sipping morning coffee',
    motion: 'coffee',
    timeline: [
      { src: '/img/sprite/coffee.png', durationMs: 1600 },
      { src: '/img/sprite/coffee-yawn.png', durationMs: 1050 },
      { src: '/img/sprite/coffee.png', durationMs: 900 },
      { src: '/img/sprite/coffee-sip.png', durationMs: 950 },
      { src: '/img/sprite/coffee.png', durationMs: 2100 },
    ],
  },
  work: {
    id: 'work',
    label: 'Work',
    src: '/img/sprite/work.png',
    alt: 'Pixel art Pulkit coding at a laptop in a Batman Secretlab chair',
    motion: 'work',
    overlays: {
      blink: '/img/sprite/work-overlay-blink.png',
      action: '/img/sprite/work-overlay-type.png',
    },
  },
  workout: {
    id: 'workout',
    label: 'Workout',
    src: '/img/sprite/workout-up.png',
    alt: 'Pixel art Pulkit doing a full-range incline bench press with headphones',
    motion: 'workout',
    timeline: [
      { src: '/img/sprite/workout-up.png', durationMs: 1150 },
      { src: '/img/sprite/workout.png', durationMs: 280 },
      { src: '/img/sprite/workout-down.png', durationMs: 220 },
      { src: '/img/sprite/workout.png', durationMs: 240 },
    ],
  },
  reading: {
    id: 'reading',
    label: 'Reading',
    src: '/img/sprite/reading.png',
    alt: 'Pixel art Pulkit reading an open book',
    motion: 'reading',
    timeline: [
      { src: '/img/sprite/reading.png', durationMs: 3200 },
      { src: '/img/sprite/reading-mid.png', durationMs: 160 },
      { src: '/img/sprite/reading-flip.png', durationMs: 220 },
      { src: '/img/sprite/reading.png', durationMs: 2800 },
    ],
  },
  game: {
    id: 'game',
    label: 'Gaming',
    src: '/img/sprite/steamdeck.png',
    alt: 'Pixel art Pulkit playing a Steam Deck kicked back in a Batman Secretlab chair',
    motion: 'game',
    overlays: {
      blink: '/img/sprite/steamdeck-overlay-blink.png',
      action: '/img/sprite/steamdeck-overlay-play.png',
    },
  },
  sleep: {
    id: 'sleep',
    label: 'Night',
    src: '/img/sprite/night-desk.png',
    alt: 'Pixel art Pulkit napping at his desk in a Batman Secretlab chair',
    motion: 'sleep',
  },
  'night-desk': {
    id: 'night-desk',
    label: 'Night 1: Desk',
    src: '/img/sprite/night-desk.png',
    alt: 'Pixel art Pulkit napping at his laptop desk',
    motion: 'sleep',
  },
  'night-chair': {
    id: 'night-chair',
    label: 'Night 2: Chair',
    src: '/img/sprite/night-chair.png',
    alt: 'Pixel art Pulkit napping in an armchair',
    motion: 'sleep',
  },
  'night-stoop': {
    id: 'night-stoop',
    label: 'Night 4: Stoop',
    src: '/img/sprite/night-stoop.png',
    alt: 'Pixel art Pulkit dozing on a NYC brownstone stoop',
    motion: 'sleep',
  },
};

export const LAB_OPTIONS: ReadonlyArray<{
  value: SpriteSelection;
  label: string;
  placeholder?: boolean;
}> = [
  { value: 'auto', label: 'Auto (NYC)' },
  { value: 'coffee', label: 'Morning' },
  { value: 'work', label: 'Work' },
  { value: 'workout', label: 'Workout' },
  { value: 'reading', label: 'Reading' },
  { value: 'game', label: 'Gaming' },
  { value: 'sleep', label: 'Night' },
];

const VALID_SELECTIONS = new Set<string>(LAB_OPTIONS.map((o) => o.value));

const nycPartsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  weekday: 'short',
  hour: '2-digit',
  hour12: false,
});

const nycClockFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZoneName: 'short',
});

function getNycWeekdayAndHour(date: Date): { weekday: string; hour: number } {
  const parts = nycPartsFormatter.formatToParts(date);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const hour = rawHour === 24 ? 0 : rawHour;
  return { weekday, hour };
}

export function resolveSpriteState(date: Date): SpriteStateId {
  const { weekday, hour } = getNycWeekdayAndHour(date);
  const isWeekend = weekday === 'Sat' || weekday === 'Sun';

  if (hour >= 17 && hour < 19) return 'workout';
  if (hour >= 19 && hour < 23) return 'reading';

  if (isWeekend) {
    if (hour >= 8 && hour < 10) return 'coffee';
    if (hour >= 10 && hour < 17) return 'game';
    return 'sleep';
  }

  if (hour >= 7 && hour < 9) return 'coffee';
  if (hour >= 9 && hour < 17) return 'work';
  return 'sleep';
}

export function formatNycClock(date: Date): string {
  const parts = nycClockFormatter.formatToParts(date);
  const hour = parts.find((p) => p.type === 'hour')?.value ?? '';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '';
  const dayPeriod = (parts.find((p) => p.type === 'dayPeriod')?.value ?? '').toUpperCase();
  const tz = parts.find((p) => p.type === 'timeZoneName')?.value ?? 'EST';
  return `NYC · ${hour}:${minute} ${dayPeriod} ${tz}`;
}

export function getSpriteDef(id: SpriteStateId | NightPreviewId): SpriteStateDef {
  return SPRITE_STATES[id];
}

export function isValidSelection(value: string | null | undefined): value is SpriteSelection {
  return typeof value === 'string' && VALID_SELECTIONS.has(value);
}
