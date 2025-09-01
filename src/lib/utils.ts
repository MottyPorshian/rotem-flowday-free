
import { Habit, CheckIn } from './models'
import { db, uid } from './storage'

export function todayKey(d=new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}

export function currentPeriod(date=new Date()): 'morning'|'midday'|'evening' {
  const h = date.getHours();
  if (h < 12) return 'morning';
  if (h < 18) return 'midday';
  return 'evening';
}

export function isHabitDueToday(h: Habit, date=new Date()) {
  if (h.archived) return false;
  if (h.cadenceType==='daily' || !h.cadenceType) return true;
  const day = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][date.getDay()];
  if (h.cadenceType==='weekly') return (h.cadenceDays||[]).includes(day);
  return true;
}

export function getOrCreateTodayCheckIn(): CheckIn {
  const key = todayKey();
  let c = db.getCheckIn(key);
  if (!c) { c = { id: uid(), userId:'local', date: key, entries: [], completionRate: 0, streak: 0 }; db.upsertCheckIn(c); }
  return c;
}

export function recomputeCompletionRate(dateKey: string) {
  const routines = db.listRoutines().filter(r => r.isActive!==false);
  const habits = db.listHabits().filter(h => isHabitDueToday(h));
  const requiredSteps = routines.flatMap(r => r.steps).filter(s => s.required!==false);
  const total = requiredSteps.length + habits.length;
  const c = db.getCheckIn(dateKey);
  if (!c) return;
  const completedIds = new Set(c.entries.filter(e => e.value===true || (typeof e.value==='number' && e.value>0)).map(e => e.refId + ':' + e.kind));
  let completed = 0;
  requiredSteps.forEach(s => { if (completedIds.has(s.id+':step')) completed++; });
  habits.forEach(h => { if (completedIds.has(h.id+':habit')) completed++; });
  c.completionRate = total>0 ? Math.round((completed/total)*100) : 0;
  db.upsertCheckIn(c);
}

export function recomputeStreak() {
  const all = db.listCheckIns().sort((a,b)=> a.date < b.date ? -1 : 1);
  const today = todayKey();
  let streak = 0;
  for (let i = all.length-1; i>=0; i--) {
    const c = all[i];
    if (!c.completionRate || c.completionRate<=0) break;
    streak++;
    if (c.date===today) break;
  }
  const c = db.getCheckIn(today);
  if (c) { c.streak = streak; db.upsertCheckIn(c); }
}

export function download(filename: string, text: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type:'text/plain'}));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function toCSV(rows: any[]) {
  if (rows.length===0) return '';
  const headers = Object.keys(rows[0]);
  const esc = (v:any)=>{
    const s = String(v??'');
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g,'""') + '"';
    return s;
  };
  const lines = [headers.join(',')].concat(rows.map(r => headers.map(h=>esc(r[h])).join(',')));
  return lines.join('\n');
}

export function createICS({ title, description, startLocal, durationMinutes }:{title:string, description?:string, startLocal: string, durationMinutes:number}) {
  const dt = startLocal.replace(/[-:]/g,'').replace('T','T') + '00';
  const end = new Date(startLocal);
  end.setMinutes(end.getMinutes()+durationMinutes);
  const dtEnd = end.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const now = new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  return [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rotem FlowDay//EN','BEGIN:VEVENT',
    `UID:${Math.random().toString(36).slice(2)}@rotem-flowday`, `DTSTAMP:${now}`,
    `DTSTART:${dt}Z`, `DTEND:${dtEnd}`, `SUMMARY:${title}`, description ? `DESCRIPTION:${description}` : '',
    'RRULE:FREQ=DAILY','END:VEVENT','END:VCALENDAR'
  ].filter(Boolean).join('\r\n');
}
