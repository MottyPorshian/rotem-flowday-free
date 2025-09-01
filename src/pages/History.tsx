
import React from 'react'
import { db } from '../lib/storage'
import { download, toCSV } from '../lib/utils'
import { t } from '../lib/i18n'

export default function History(){
  const [rows, setRows] = React.useState(db.listCheckIns().sort((a,b)=> a.date<b.date ? 1 : -1));

  function exportCSV(){
    const data = rows.map(r=>({ date:r.date, completionRate:r.completionRate||0, streak:r.streak||0 }));
    download('flowday-history.csv', toCSV(data));
  }

  return (
    <div className="container">
      <div className="row" style={{justifyContent:'space-between'}}>
        <div className="section-title">{t('history.title')}</div>
        <button onClick={exportCSV}>{t('btn.exportCsv')}</button>
      </div>
      <div className="grid three">
        {rows.map(r=>(
          <div key={r.id} className="card">
            <div className="row" style={{justifyContent:'space-between'}}>
              <div style={{fontWeight:700}}>{r.date}</div>
              <div className="muted">{r.completionRate||0}%</div>
            </div>
            <div className="muted">{t('today.streak')}: {r.streak||0}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
