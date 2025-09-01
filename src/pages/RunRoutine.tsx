
import React from 'react'
import { db } from '../lib/storage'
import { Step } from '../lib/models'
import StepCard from '../components/StepCard'
import { getOrCreateTodayCheckIn } from '../lib/utils'
import { t } from '../lib/i18n'

export default function RunRoutine(){
  const id = window.location.hash.split('/')[2];
  const routine = db.listRoutines().find(r=>r.id===id);
  const [idx, setIdx] = React.useState(0);
  const steps = routine?.steps?.slice().sort((a,b)=>(a.order??0)-(b.order??0)) || [];
  const step = steps[idx];

  function complete(){
    if (!step) return;
    const c = getOrCreateTodayCheckIn();
    c.entries = c.entries.filter(e=> !(e.kind==='step' && e.refId===step.id));
    c.entries.push({ kind:'step', refId: step.id, value: true, completedAt: new Date().toISOString() });
    db.upsertCheckIn(c);
    if (idx < steps.length-1) setIdx(idx+1);
  }

  function skip(){
    if (idx < steps.length-1) setIdx(idx+1);
  }

  if (!routine) return <div className="container"><div className="card">{t('run.notFound')}</div></div>;

  return (
    <div className="container">
      <div className="card">
        <div className="section-title">{t('run.running')}: {routine.name}</div>
      </div>
      {step ? <StepCard step={step} onComplete={complete} onSkip={skip} /> : (
        <div className="card">{t('run.done')} <a href="#/today" className="btn">{t('run.backToday')}</a></div>
      )}
    </div>
  )
}
