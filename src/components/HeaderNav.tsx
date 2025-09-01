
import React from 'react'
import { t } from '../lib/i18n'

export default function HeaderNav(){
  const [hash,setHash] = React.useState(window.location.hash || '#/today')
  React.useEffect(()=>{
    const h=()=> setHash(window.location.hash || '#/today');
    window.addEventListener('hashchange', h);
    return ()=> window.removeEventListener('hashchange', h);
  },[])

const [lang, setLangState] = React.useState(document.documentElement.lang || 'en')
React.useEffect(()=>{
  const fn = (e:any)=> setLangState(document.documentElement.lang || (e?.detail || 'en'));
  window.addEventListener('flowday-lang', fn);
  return ()=> window.removeEventListener('flowday-lang', fn);
},[])

const tabs = [
  { path:'#/today', label:t('tab.today') },
  { path:'#/routines', label:t('tab.routines') },
  { path:'#/habits', label:t('tab.habits') },
  { path:'#/discover', label:t('tab.discover') },
  { path:'#/history', label:t('tab.history') },
  { path:'#/settings', label:t('tab.settings') },
]

return (
  <div className="nav">
      <h1>{t('app.title')}</h1>
      <div className="tabs">
        {tabs.map(ti=>{
          const active = hash.startsWith(ti.path);
          return <a key={ti.path} href={ti.path} className={active ? 'tab active' : 'tab'}>{ti.label}</a>
        })}
      </div>
    </div>
  )
}
