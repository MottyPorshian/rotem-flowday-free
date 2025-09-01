
import React from 'react'
import { Step } from '../lib/models'
import { t } from '../lib/i18n'

export default function StepCard({step, onComplete, onSkip}:{step:Step, onComplete:()=>void, onSkip:()=>void}){
  const [running, setRunning] = React.useState(false);
  const [left, setLeft] = React.useState(step.durationSec ?? 0);

  React.useEffect(()=>{
    setLeft(step.durationSec ?? 0);
    setRunning(false);
  },[step.id]);

  React.useEffect(()=>{
    if (!running) return;
    if ((step.checkType!=='timer') || !left) return;
    const tmr = setInterval(()=>{
      setLeft(x => {
        if (x<=1){ clearInterval(tmr); onComplete(); return 0; }
        return x-1;
      })
    },1000);
    return ()=> clearInterval(tmr);
  },[running, step.checkType, left]);

  return (
    <div className="card">
      <div className="row">
        <div className="col" style={{flex:1}}>
          <div className="section-title">{step.title}</div>
          {step.notes && <div className="muted">{step.notes}</div>}
          {step.checkType==='timer' && <div className="timer">{left}s</div>}
          {step.checkType==='counter' && <div className="muted">{t('step.target')}: {step.countTarget ?? 1}</div>}
        </div>
        <div className="col">
          {step.checkType==='timer' ? (
            <div className="row">
              <button onClick={()=>setRunning(!running)}>{running? t('step.pause') : t('step.start')}</button>
              <button onClick={onComplete}>{t('step.complete')}</button>
            </div>
          ): (
            <div className="row">
              <button onClick={onComplete}>{t('step.complete')}</button>
              <button onClick={onSkip}>{t('step.skip')}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
