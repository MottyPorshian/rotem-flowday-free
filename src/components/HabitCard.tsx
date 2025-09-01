
import React from 'react'
import { Habit } from '../lib/models'
import { t } from '../lib/i18n'

export default function HabitCard({habit, onToggle, onIncrement}:{habit:Habit, onToggle:()=>void, onIncrement:(delta:number)=>void}){
  return (
    <div className="item">
      <div className="row">
        <div style={{fontWeight:600}}>{habit.title}</div>
        <div className="right">
          {habit.goalType==='count' ? (
            <div className="inline">
              <button onClick={()=>onIncrement(-1)}>-</button>
              <button onClick={()=>onIncrement(+1)}>+</button>
            </div>
          ) : (
            <button onClick={onToggle}>{t('btn.done')}</button>
          )}
        </div>
      </div>
      <div className="muted">{t('habits.cadence')}: {habit.cadenceType||'daily'}</div>
    </div>
  )
}
