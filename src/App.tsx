
import React from 'react'
import HeaderNav from './components/HeaderNav'
import Today from './pages/Today'
import Routines from './pages/Routines'
import Habits from './pages/Habits'
import Discover from './pages/Discover'
import History from './pages/History'
import Settings from './pages/Settings'
import RunRoutine from './pages/RunRoutine'
import { db } from './lib/storage'
import { initI18n } from './lib/i18n'

function useHashRoute(){
  const [hash,setHash] = React.useState(window.location.hash || '#/today')
  React.useEffect(()=>{
    const h=()=> setHash(window.location.hash || '#/today');
    window.addEventListener('hashchange', h);
    if (!window.location.hash){ window.location.hash = '#/today'; }
    return ()=> window.removeEventListener('hashchange', h);
  },[])
  return hash;
}

export default function App(){
  React.useEffect(()=>{
    initI18n();
    if (!db.getProfile()){
      db.upsertProfile({ userId:'local', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, wakeTime:'07:00', sleepTime:'22:30', reminderTone:'Normal' });
    }
  },[]);

  const hash = useHashRoute();
  return (
    <div style={{minHeight:'100%'}}>
      <HeaderNav />
      {hash.startsWith('#/today') && <Today />}
      {hash.startsWith('#/routines') && <Routines />}
      {hash.startsWith('#/habits') && <Habits />}
      {hash.startsWith('#/discover') && <Discover />}
      {hash.startsWith('#/history') && <History />}
      {hash.startsWith('#/settings') && <Settings />}
      {hash.startsWith('#/run/') && <RunRoutine />}
    </div>
  )
}
