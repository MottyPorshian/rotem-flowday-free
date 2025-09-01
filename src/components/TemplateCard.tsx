
import React from 'react'
import { Template } from '../lib/models'
import { t } from '../lib/i18n'

export default function TemplateCard({ tpl, onAdd }:{ tpl: Template, onAdd:()=>void }){
  return (
    <div className="card">
      <div className="section-title">{tpl.title}</div>
      {tpl.description && <div className="muted">{tpl.description}</div>}
      <div className="muted">{(tpl.tags||[]).join(' • ')}</div>
      <div className="spacer"></div>
      <button onClick={onAdd}>{t('discover.addPlan')}</button>
    </div>
  )
}
