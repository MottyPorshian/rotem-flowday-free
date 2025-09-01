
import React from 'react'
import { db } from '../lib/storage'
import TemplateCard from '../components/TemplateCard'
import { seed } from '../lib/seed'
import { t } from '../lib/i18n'

export default function Discover(){
  const [templates, setTemplates] = React.useState(db.listTemplates());

  React.useEffect(()=>{
    if (templates.length===0){ seed(); setTemplates(db.listTemplates()); }
  },[]);


function localizeTpl(tpl:any){
  const lang = document.documentElement.lang || 'en';
  if (lang !== 'he') return tpl;
  const map: Record<string,{title:string, desc?:string, tags?:string[]}> = {
    'Clean Morning': { title:'בוקר נקי', desc:'פתיחת יום רכה ~6 דקות.', tags:['בוקר','רגוע'] },
    'Deep Work': { title:'עבודה עמוקה', desc:'בלוק פוקוס + הפסקת התאוששות.', tags:['פוקוס','צהריים'] },
    'Calm Evening': { title:'ערב רגוע', desc:'סגירת יום בלי מסכים.', tags:['ערב','רגוע'] },
  };
  const m = map[tpl.title];
  if (!m) return tpl;
  return { ...tpl, title: m.title, description: m.desc || tpl.description, tags: m.tags || tpl.tags };
}

function addTemplate(tpl:any){
    const steps = (tpl.steps||[]).map((s:any,i:number)=> ({...s, order:i}));
    db.addRoutine({ name:tpl.title, period: inferPeriod(tpl.tags||[]), steps, isActive:true, carryMode:'keep' });
    alert(t('discover.added'));
  }

  function inferPeriod(tags:string[]): any {
    if (tags.includes('Morning')) return 'morning';
    if (tags.includes('Evening')) return 'evening';
    if (tags.includes('Midday') || tags.includes('Focus')) return 'midday';
    return 'custom';
  }

  return (
    <div className="container">
      <div className="section-title">{t('discover.templates')}</div>
      <div className="grid two">
        {templates.map((tpl)=> (
          <TemplateCard key={tpl.id} tpl={localizeTpl(tpl) as any} onAdd={()=>addTemplate(tpl)} />
        ))}
      </div>
    </div>
  )
}
