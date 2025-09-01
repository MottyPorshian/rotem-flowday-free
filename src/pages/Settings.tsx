
import React from 'react'
import { db } from '../lib/storage'
import type { Profile } from '../lib/models'
import { createICS } from '../lib/utils'
import { t, setLang, getLang } from '../lib/i18n'

export default function Settings(){
  const [p, setP] = React.useState<Profile>(db.getProfile() || { userId:'local', displayName:'', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, wakeTime:'07:00', sleepTime:'22:30', dndStart:'22:00', dndEnd:'07:00', reminderTone:'Normal' } as Profile);

  function save(){
    db.upsertProfile(p as any);
    alert(t('settings.saved'));
  }

  function exportJSON(){
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([db.exportAll()], {type:'application/json'}));
    a.download = 'flowday-export.json';
    a.click();
  }
  function importJSON(ev: React.ChangeEvent<HTMLInputElement>){
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ()=> {
      try { db.importAll(String(reader.result)); alert('Imported. Reload the app.'); } catch { alert('Invalid file.'); }
    };
    reader.readAsText(file);
  }

  function wipe(){
    if (confirm(t('settings.confirmDeleteAll'))){
      db.wipeAll();
      location.reload();
    }
  }

  function addICS(){
    const date = new Date();
    const [h,m] = String(p.wakeTime||'07:00').split(':').map(Number);
    date.setHours(h, m, 0, 0);
    const day = date.toISOString().slice(0,10);
    const ics = createICS({ title:'Morning Routine — FlowDay', description:'Start your day', startLocal:`${day}T${p.wakeTime||'07:00'}`, durationMinutes:30 });
    const blob = new Blob([ics], {type:'text/calendar'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'morning-routine.ics';
    a.click();
  }

  return (
    <div className="container">
      <div className="section-title">{t('settings.profile')}</div>
      <div className="grid two card">
        <input placeholder={t('settings.displayName')} value={p.displayName||''} onChange={e=>setP({...p, displayName:e.target.value})} />
        <input placeholder={t('settings.timezone')} value={p.timezone||''} onChange={e=>setP({...p, timezone:e.target.value})} />
        <input placeholder={t('settings.wake')} value={p.wakeTime||''} onChange={e=>setP({...p, wakeTime:e.target.value})} />
        <input placeholder={t('settings.sleep')} value={p.sleepTime||''} onChange={e=>setP({...p, sleepTime:e.target.value})} />
        <select value={p.reminderTone||'Normal'} onChange={e=>setP({...p, reminderTone: e.target.value as any})}>
          <option value="Subtle">{t('tone.subtle')}</option>
          <option value="Normal">{t('tone.normal')}</option>
          <option value="Coachy">{t('tone.coachy')}</option>
        </select>
        <button onClick={save}>{t('btn.save')}</button>
      </div>

      <div className="spacer"></div>
      <div className="section-title">{t('settings.language')}</div>
      <div className="card">
        <div className="row">
          <select value={p.locale||getLang()} onChange={e=>{ const lang = e.target.value as any; setLang(lang); setP({...p, locale: lang}); }}>
            <option value="en">English</option>
            <option value="he">עברית</option>
          </select>
        </div>
      </div>

      <div className="spacer"></div>
      <div className="section-title">{t('settings.data')}</div>
      <div className="card">
        <div className="row">
          <button onClick={exportJSON}>{t('settings.exportJson')}</button>
          <label className="btn">{t('settings.importJson')}<input type="file" style={{display:'none'}} onChange={importJSON} /></label>
          <button onClick={wipe}>{t('settings.deleteAll')}</button>
        </div>
      </div>

      <div className="spacer"></div>
      <div className="section-title">{t('settings.calendar')}</div>
      <div className="card">
        <div className="row">
          <div>Add a repeating Morning Routine reminder to your calendar (.ics file)</div>
          <button onClick={addICS}>{t('settings.downloadIcs')}</button>
        </div>
      </div>
    </div>
  )
}
