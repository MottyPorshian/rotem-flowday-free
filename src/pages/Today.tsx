
import React from 'react'
import MoodSlider from '../components/MoodSlider'
import ProgressRing from '../components/ProgressRing'
import HabitCard from '../components/HabitCard'
import { db } from '../lib/storage'
import { currentPeriod, getOrCreateTodayCheckIn, recomputeCompletionRate, recomputeStreak, todayKey, download, toCSV } from '../lib/utils'
import { Routine, Step } from '../lib/models'
import { t } from '../lib/i18n'

export default function Today(){
  const profile = db.getProfile();
  const [mood, setMood] = React.useState(0);
  const [note, setNote] = React.useState('');
  const [completion, setCompletion] = React.useState(0);
  const [streak, setStreak] = React.useState(0);
  const [routine, setRoutine] = React.useState<Routine|undefined>(undefined);
  const [steps, setSteps] = React.useState<Step[]>([]);
  const [habits, setHabits] = React.useState(db.listHabits().filter(h=>!h.archived));

  const refresh = () => {
    const period = currentPeriod();
    const r = db.listRoutines().find(x => (x.period===period) && (x.isActive!==false));
    setRoutine(r);
    setSteps(r?.steps?.slice().sort((a,b)=>(a.order??0)-(b.order??0)) || []);
    setHabits(db.listHabits().filter(h=>!h.archived));
    recomputeCompletionRate(todayKey());
    recomputeStreak();
    const c = db.getCheckIn(todayKey());
    setCompletion(c?.completionRate || 0);
    setStreak(c?.streak || 0);
  };

  React.useEffect(()=>{ refresh(); },[]);

  function completeStep(stepId: string){
    const c = getOrCreateTodayCheckIn();
    c.entries = c.entries.filter(e=> !(e.kind==='step' && e.refId===stepId));
    c.entries.push({ kind:'step', refId: stepId, value: true, completedAt: new Date().toISOString() });
    db.upsertCheckIn(c);
    refresh();
  }

  function toggleHabit(habitId: string){
    const c = getOrCreateTodayCheckIn();
    const exist = c.entries.find(e=> e.kind==='habit' && e.refId===habitId);
    if (exist) {
      exist.value = !(exist.value as boolean);
    } else {
      c.entries.push({ kind:'habit', refId: habitId, value: true, completedAt: new Date().toISOString() });
    }
    db.upsertCheckIn(c);
    refresh();
  }

  function incHabit(habitId: string, delta:number){
    const c = getOrCreateTodayCheckIn();
    const exist = c.entries.find(e=> e.kind==='habit' && e.refId===habitId);
    if (exist) {
      const v = Number(exist.value||0) + delta;
      exist.value = Math.max(0, v);
    } else {
      c.entries.push({ kind:'habit', refId: habitId, value: Math.max(0, delta), completedAt: new Date().toISOString() });
    }
    db.upsertCheckIn(c);
    refresh();
  }

  function saveMood(){
    db.addMood({ timestamp: new Date().toISOString(), valence: mood, note });
    setNote('');
  }

  function exportCSV(){
    const rows = db.listCheckIns().map(c=>({ date:c.date, completionRate:c.completionRate||0, streak:c.streak||0 }));
    download('flowday-history.csv', toCSV(rows));
  }

  return (
    <div className="container">
      <div className="grid two">
        <div className="card">
          <div className="section-title">{t('greet.hello')}{profile?.displayName?`, ${profile.displayName}`:''} 👋</div>
          <div className="muted">{new Date().toLocaleString()} — {routine? t('today.routineReady') : t('today.noRoutine')}</div>
          <div className="spacer"></div>
          <MoodSlider value={mood} onChange={setMood} />
          <textarea placeholder={t('today.moodNotePlaceholder')} value={note} onChange={e=>setNote(e.target.value)} />
          <div className="spacer"></div>
          <button onClick={saveMood}>{t('today.logMood')}</button>
        </div>
        <div className="kpi row" style={{justifyContent:'space-between'}}>
          <div className="col">
            <div className="muted">{t('today.progress')}</div>
            <div className="row" style={{gap:16, alignItems:'center'}}>
              <ProgressRing percent={completion} />
              <div>
                <div className="section-title">{completion}% complete</div>
                <div className="muted">{t('today.streak')}: {streak} days</div>
              </div>
            </div>
          </div>
          <div className="col">
            <button onClick={exportCSV}>{t('btn.exportCsv')}</button>
          </div>
        </div>
      </div>

      <div className="spacer"></div>
      <div className="section-title">{t('section.plannedSteps')}</div>
      <div className="list">
        {steps.length>0 ? steps.map(s=>(
          <div className="item" key={s.id}>
            <div className="row">
              <div style={{fontWeight:600}}>{s.title}</div>
              <div className="right">
                {s.checkType==='timer' ? <a className="btn" href={`#/run/${routine!.id}`}>{t('step.start')}</a>
                : s.checkType==='counter' ? <span className="muted">{t('step.target')} {s.countTarget??1}</span>
                : <button onClick={()=>completeStep(s.id)}>{t('step.complete')}</button>}
              </div>
            </div>
            {s.notes && <div className="muted">{s.notes}</div>}
          </div>
        )) : <div className="muted">{t('section.noSteps')}</div>}
      </div>

      <div className="spacer"></div>
      <div className="section-title">{t('section.habits')}</div>
      <div className="list">
        {habits.length>0 ? habits.map(h=>(
          <HabitCard key={h.id} habit={h} onToggle={()=>toggleHabit(h.id)} onIncrement={d=>incHabit(h.id,d)} />
        )) : <div className="muted">{t('section.noHabits')}</div>}
      </div>
    </div>
  )
}
