
import React from 'react'

export default function ProgressRing({percent}:{percent:number}){
  const p = Math.max(0, Math.min(100, percent));
  return <div className="ring">{p}%</div>
}
