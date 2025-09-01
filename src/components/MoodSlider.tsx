
import React from 'react'

export default function MoodSlider({value, onChange}:{value:number, onChange:(v:number)=>void}){
  return (
    <div className="row" style={{alignItems:'center'}}>
      <input type="range" min={-3} max={3} value={value} onChange={e=>onChange(Number(e.target.value))} />
      <div className="muted">Mood: {value}</div>
    </div>
  )
}
