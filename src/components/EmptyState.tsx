
import React from 'react'

export default function EmptyState({title, subtitle, ctaText, onClick}:{title:string, subtitle?:string, ctaText:string, onClick:()=>void}){
  return (
    <div className="card" style={{textAlign:'center'}}>
      <div className="section-title">{title}</div>
      {subtitle && <div className="muted">{subtitle}</div>}
      <div className="spacer"></div>
      <button onClick={onClick}>{ctaText}</button>
    </div>
  )
}
