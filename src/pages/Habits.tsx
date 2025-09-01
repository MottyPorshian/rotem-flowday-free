
import React from 'react'
import { db } from '../lib/storage'
import { Habit } from '../lib/models'
import { t } from '../lib/i18n'

export default function Habits(){
  const [list, setList] = React.useState<Habit[]>(db.listHabits());
  const [editing, setEditing] = React.useState<Habit|null>(null);
  const [showNew, setShowNew] = React.useState(false);

  function refresh(){ setList(db.listHabits()); }

  function startNew(){
    setEditing({ id:'NEW', userId:'local', title:'New Habit', cadenceType:'daily', goalType:'boolean', goalValue:1, archived:false } as any);
    setShowNew(true);
  }

  function save(){
    if (!editing) return;
    if ((editing as any).id==='NEW'){
      const { id, ...rest } = editing as any;
      db.addHabit(rest);
    } else {
      db.updateHabit((editing as any).id, editing as any);
    }
    setEditing(null); setShowNew(false); refresh();
  }

  function remove(id:string){
    if (confirm(t('confirm.deleteHabit'))){ db.deleteHabit(id); refresh(); }
  }

  function edit(h: Habit){ setEditing(JSON.parse(JSON.stringify(h))); setShowNew(false); }

  const cadences = ['daily','weekly','custom'] as const;
  const goals = ['boolean','count'] as const;

  return (
    <div className="container">
      <div className="row" style={{justifyContent:'space-between'}}>
        <div className="section-title">{t('habits.title')}</div>
        <button onClick={startNew}>{t('habits.new')}</button>
      </div>

      <div className="grid two">
        {list.map(h=>(
          <div key={h.id} className="card">
            <div className="row" style={{justifyContent:'space-between'}}>
              <div style={{fontWeight:700}}>{h.title}</div>
              <div className="inline">
                <label className="muted">{t('habits.archived')} <input type="checkbox" checked={!!h.archived} onChange={e=>{ db.updateHabit(h.id,{archived:e.target.checked}); refresh(); }} /></label>
                <button onClick={()=>edit(h)}>{t('btn.edit')}</button>
                <button onClick={()=>remove(h.id)}>{t('btn.delete')}</button>
              </div>
            </div>
            <div className="muted">{t('habits.cadence')}: {h.cadenceType||'daily'} • {t('habits.goal')}: {h.goalType||'boolean'} {h.goalType==='count' ? `(${h.goalValue})`:''}</div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="card" style={{marginTop:12}}>
          <div className="section-title">{showNew? t('habits.editTitleNew') : t('habits.editTitle')}</div>
          <div className="grid two">
            <input value={(editing as any).title} onChange={e=>setEditing({...editing!, title:e.target.value} as any)} />
            <select value={(editing as any).cadenceType||'daily'} onChange={e=>setEditing({...editing!, cadenceType: e.target.value as any} as any)}>
              {cadences.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="grid two">
            <select value={(editing as any).goalType||'boolean'} onChange={e=>setEditing({...editing!, goalType: e.target.value as any} as any)}>
              {goals.map(g=><option key={g} value={g}>{g}</option>)}
            </select>
            <input type="number" value={(editing as any).goalValue||1} onChange={e=>setEditing({...editing!, goalValue: Number(e.target.value)} as any)} />
          </div>
          <div className="row">
            <button onClick={()=> setEditing(null as any)}>{t('btn.cancel')}</button>
            <button onClick={save}>{t('btn.save')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
