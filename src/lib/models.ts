
export type ID = string;

export type Profile = {
  userId: string;
  displayName?: string;
  timezone?: string;
  wakeTime?: string;
  sleepTime?: string;
  goals?: string[];
  reminderTone?: 'Subtle'|'Normal'|'Coachy';
  dndStart?: string;
  dndEnd?: string;
  locale?: string;
};

export type Step = {
  id: ID;
  title: string;
  notes?: string;
  durationSec?: number;
  checkType?: 'checkbox' | 'timer' | 'counter';
  order?: number;
  required?: boolean;
  countTarget?: number;
};

export type Routine = {
  id: ID;
  userId: string;
  name: string;
  period: 'morning'|'midday'|'evening'|'custom';
  color?: string;
  icon?: string;
  carryMode?: 'keep'|'bottom'|'none';
  isActive?: boolean;
  steps: Step[];
};

export type Habit = {
  id: ID;
  userId: string;
  title: string;
  cadenceType?: 'daily'|'weekly'|'custom';
  cadenceDays?: string[];
  goalType?: 'boolean'|'count';
  goalValue?: number;
  icon?: string;
  color?: string;
  archived?: boolean;
};

export type CheckEntry = {
  kind: 'step'|'habit';
  refId: ID;
  value: number|boolean;
  completedAt: string;
};

export type CheckIn = {
  id: ID;
  userId: string;
  date: string;
  entries: CheckEntry[];
  completionRate?: number;
  streak?: number;
};

export type Mood = {
  id: ID;
  userId: string;
  timestamp: string;
  valence: number;
  tags?: string[];
  note?: string;
};

export type Template = {
  id: ID;
  type: 'template'|'tip'|'challenge'|'affirmation';
  title: string;
  description?: string;
  steps?: Step[];
  tags?: string[];
  locale?: string;
  author?: string;
  isFeatured?: boolean;
};
