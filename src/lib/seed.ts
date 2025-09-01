
import { Template } from './models'
import { db, uid } from './storage'

export function seed() {
  const templates: Template[] = [
    {
      id: uid(),
      type:'template',
      title:'Clean Morning',
      description:'A gentle start to your day in ~6 minutes.',
      tags:['Morning','Calm'],
      steps: [
        { id: uid(), title:'Wake & Water', checkType:'timer', durationSec:120, required:true },
        { id: uid(), title:'Make Bed', checkType:'checkbox', required:true },
        { id: uid(), title:'Open Curtains & Air', checkType:'timer', durationSec:60, required:true },
        { id: uid(), title:'Quick Stretch', checkType:'timer', durationSec:180, required:false },
      ]
    },
    {
      id: uid(),
      type:'template',
      title:'Deep Work',
      description:'Focus block + restorative micro-break.',
      tags:['Focus','Midday'],
      steps: [
        { id: uid(), title:'Prep Desk', checkType:'timer', durationSec:120, required:true },
        { id: uid(), title:'50-min Focus', checkType:'timer', durationSec:3000, required:true },
        { id: uid(), title:'10-min Walk', checkType:'timer', durationSec:600, required:false },
      ]
    },
    {
      id: uid(),
      type:'template',
      title:'Calm Evening',
      description:'Wind down without screens.',
      tags:['Evening','Calm'],
      steps: [
        { id: uid(), title:'Tidy 5 items', checkType:'counter', countTarget:5, required:false },
        { id: uid(), title:'No Screens', checkType:'timer', durationSec:1800, required:true },
        { id: uid(), title:'Plan Tomorrow', checkType:'timer', durationSec:300, required:true },
      ]
    }
  ];
  db.seedTemplates(templates);
}
