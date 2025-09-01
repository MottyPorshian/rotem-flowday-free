
import React from 'react'
import { db, uid } from '../lib/storage'
import { Routine, Step } from '../lib/models'
import { t } from '../lib/i18n'

export default function Routines(){
  const [list, setList] = React.useState<Routine[]>(db.listRoutines());
  const [editing, setEditing] = React.useState<Routine|null>(null);
  const [showNew, setShowNew] = React.useState(false);

  function refresh(){ setList(db.listRoutines()); }

  function startNew(){
    setEditing({
      id:'NEW', userId:'local', name:'New Routine', period:'morning', isActive:true, carryMode:'keep',
      steps: [ { id: uid(), title:'Sample Step', checkType:'checkbox', order:0, required:true } ]
    });
    setShowNew(true);
  }

  function save(){
    if (!editing) return;
    if (editing.id==='NEW'){
      const { id, ...rest } = editing as any;
      db.addRoutine(rest);
    } else {
      db.updateRoutine(editing.id, editing);
    }
    setEditing(null); setShowNew(false); refresh();
  }

  function remove(id:string){
    if (confirm(t('confirm.deleteRoutine'))){ db.deleteRoutine(id); refresh(); }
  }

  function edit(r: Routine){ setEditing(JSON.parse(JSON.stringify(r))); setShowNew(false); }

  const periods = ['morning','midday','evening','custom'] as const;
  const checkTypes = ['checkbox','timer','counter'] as const;

  return (
    <div className="container">
      <div className="row" style={{justifyContent:'space-between'}}>
        <div className="section-title">{t('routines.title')}</div>
        <button onClick={startNew}>{t('routines.new')}</button>
      </div>

      <div className="grid two">
        {list.map(r=>(
          <div key={r.id} className="card">
            <div className="row" style={{justifyContent:'space-between'}}>
              <div style={{fontWeight:700}}>{r.name}</div>
              <div className="inline">
                <label className="muted">{t('routines.active')} <input type="checkbox" checked={r.isActive!==false} onChange={e=>{ db.updateRoutine(r.id,{isActive:e.target.checked}); refresh(); }} /></label>
                <a className="btn" href={`#/run/${r.id}`}>{t('step.start')}</a>
                <button onClick={()=>edit(r)}>{t('btn.edit')}</button>
                <button onClick={()=>remove(r.id)}>{t('btn.delete')}</button>
              </div>
            </div>
            <div className="muted">{t('routines.period')}: {r.period}</div>
            <div className="muted">{t('routines.steps')}: {r.steps.length}</div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="card" style={{marginTop:12}}>
          <div className="section-title">{showNew? t('routines.editTitleNew') : t('routines.editTitle')}</div>
          <div className="grid two">
            <div>
              <label>Name<input value={editing.name} onChange={e=>setEditing({...editing!, name:e.target.value})} /></label>
            </div>
            <div>
              <label>{t('routines.period')}
                <select value={editing.period} onChange={e=>setEditing({...editing!, period: e.target.value as any})}>
                  {periods.map(p=><option key={p} value={p}>{p}</option>)}
                </select>
              </label>
            </div>
          </div>
          <div className="spacer"></div>
          <div className="section-title">Steps</div>
          {editing.steps.map((s, i)=>(
            <div key={s.id} className="item">
              <div className="grid two">
                <input value={s.title} onChange={e=>{ const steps=[...editing.steps]; steps[i] = {...s, title:e.target.value}; setEditing({...editing, steps}); }} />
                <select value={s.checkType||'checkbox'} onChange={e=>{ const steps=[...editing.steps]; steps[i]={...s, checkType: e.target.value as any}; setEditing({...editing, steps}); }}>
                  {checkTypes.map(ct=><option key={ct} value={ct}>{ct}</option>)}
                </select>
              </div>
              <div className="grid two">
                <input type="number" placeholder="durationSec" value={s.durationSec||0} onChange={e=>{ const steps=[...editing.steps]; steps[i]={...s, durationSec: Number(e.target.value)}; setEditing({...editing, steps}); }} />
                <input type="number" placeholder="countTarget" value={s.countTarget||0} onChange={e=>{ const steps=[...editing.steps]; steps[i]={...s, countTarget: Number(e.target.value)}; setEditing({...editing, steps}); }} />
              </div>
              <div className="inline">
                <label>{t('routines.step.required')} <input type="checkbox" checked={s.required!==false} onChange={e=>{ const steps=[...editing.steps]; steps[i]={...s, required: e.target.checked}; setEditing({...editing, steps}); }} /></label>
                <button onClick={()=>{ const steps=[...editing.steps]; steps.splice(i,1); setEditing({...editing, steps}); }}>{t('btn.delete')}</button>
              </div>
            </div>
          ))}
          <div className="row">
            <button onClick={()=> setEditing({...editing, steps:[...editing.steps, { id:uid(), title:'New Step', checkType:'checkbox', order: editing.steps.length, required:true }]})}>Add Step</button>
            <div className="right inline">
              <button onClick={()=>{ setEditing(null as any); }}>{t('btn.cancel')}</button>
              <button onClick={save}>{t('btn.save')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
