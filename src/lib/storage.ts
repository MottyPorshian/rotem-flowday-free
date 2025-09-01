
import { Routine, Habit, CheckIn, Mood, Template, Profile, ID } from './models'

const KEY = 'rotem-flowday-free-v1';

export type DB = {
  profile?: Profile;
  routines: Routine[];
  habits: Habit[];
  checkins: CheckIn[];
  moods: Mood[];
  templates: Template[];
};

function load(): DB {
  const raw = localStorage.getItem(KEY);
  if (!raw) return { routines:[], habits:[], checkins:[], moods:[], templates:[] };
  try { return JSON.parse(raw); } catch { return { routines:[], habits:[], checkins:[], moods:[], templates:[] }; }
}

function save(db: DB) { localStorage.setItem(KEY, JSON.stringify(db)); }

export function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export const db = {
  get(): DB { return load(); },
  set(next: DB) { save(next); },

  upsertProfile(p: Profile) {
    const d = load();
    d.profile = { ...(d.profile||{}), ...p };
    save(d);
  },
  getProfile(): Profile | undefined { return load().profile; },

  seedTemplates(ts: Template[]) {
    const d = load(); const titles = new Set(d.templates.map(t => t.title));
    ts.forEach(t => { if (!titles.has(t.title)) d.templates.push(t); });
    save(d);
  },
  listTemplates(): Template[] { return load().templates; },

  addRoutine(r: Omit<Routine,'id'|'userId'>) {
    const d = load(); const rec: Routine = { id: uid(), userId:'local', ...r };
    d.routines.push(rec); save(d); return rec;
  },
  listRoutines(): Routine[] { return load().routines; },
  updateRoutine(id: string, patch: Partial<Routine>) {
    const d = load(); d.routines = d.routines.map(r => r.id===id ? { ...r, ...patch } : r); save(d);
  },
  deleteRoutine(id: string) {
    const d = load(); d.routines = d.routines.filter(r=>r.id!==id); save(d);
  },

  addHabit(h: Omit<Habit,'id'|'userId'>) {
    const d = load(); const rec: Habit = { id: uid(), userId:'local', ...h };
    d.habits.push(rec); save(d); return rec;
  },
  listHabits(): Habit[] { return load().habits; },
  updateHabit(id: string, patch: Partial<Habit>) {
    const d = load(); d.habits = d.habits.map(h=>h.id===id ? { ...h, ...patch } : h); save(d);
  },
  deleteHabit(id: string) {
    const d = load(); d.habits = d.habits.filter(h=>h.id!==id); save(d);
  },

  getCheckIn(date: string): CheckIn | undefined { return load().checkins.find(c=>c.date===date); },
  upsertCheckIn(c: CheckIn) {
    const d = load(); const idx = d.checkins.findIndex(x=>x.id===c.id);
    if (idx>=0) d.checkins[idx]=c; else d.checkins.push(c); save(d);
  },
  listCheckIns(): CheckIn[] { return load().checkins; },

  addMood(m: Omit<Mood,'id'|'userId'>) {
    const d = load(); const rec: Mood = { id: uid(), userId:'local', ...m };
    d.moods.push(rec); save(d); return rec;
  },
  listMoods(): Mood[] { return load().moods; },

  exportAll(): string { return JSON.stringify(load(), null, 2); },
  importAll(json: string) { try { const parsed = JSON.parse(json); save(parsed); } catch {} },
  wipeAll() { localStorage.removeItem(KEY); }
}
