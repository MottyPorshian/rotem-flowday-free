
import { db } from './storage'
export type Lang = 'en' | 'he'

const dict: Record<Lang, Record<string,string>> = {
  en: {
    'app.title': 'Rotem FlowDay Free v2.4',
    'tab.today': 'Today',
    'tab.routines': 'Routines',
    'tab.habits': 'Habits',
    'tab.discover': 'Discover',
    'tab.history': 'History',
    'tab.settings': 'Settings',

    'greet.hello': 'Hello',
    'today.noRoutine': 'no active routine for this period.',
    'today.routineReady': 'your routine is ready.',
    'today.moodNotePlaceholder': 'Optional note...',
    'today.logMood': 'Log mood',
    'today.progress': 'Today',
    'today.streak': 'Streak',

    'btn.exportCsv': 'Export CSV',
    'section.plannedSteps': 'Planned steps',
    'section.noSteps': 'No steps.',
    'section.habits': 'Habits',
    'section.noHabits': 'No habits for today.',

    'step.start': 'Start',
    'step.pause': 'Pause',
    'step.complete': 'Complete',
    'step.skip': 'Skip',
    'step.target': 'Target',

    'run.running': 'Running',
    'run.done': 'All done!',
    'run.backToday': 'Back to Today',
    'run.notFound': 'Routine not found.',

    'routines.title': 'Your Routines',
    'routines.new': 'New Routine',
    'routines.active': 'Active',
    'routines.period': 'Period',
    'routines.steps': 'Steps',
    'routines.editTitleNew': 'Create Routine',
    'routines.editTitle': 'Edit Routine',
    'routines.step.required': 'Required',
    'btn.save': 'Save',
    'btn.cancel': 'Cancel',
    'btn.edit': 'Edit',
    'btn.delete': 'Delete',
    'confirm.deleteRoutine': 'Delete routine?',

    'habits.title': 'Your Habits',
    'habits.new': 'New Habit',
    'habits.archived': 'Archived',
    'habits.editTitleNew': 'Create Habit',
    'habits.editTitle': 'Edit Habit',
    'habits.cadence': 'Cadence',
    'habits.goal': 'Goal',
    'confirm.deleteHabit': 'Delete habit?',
    'btn.done': 'Done',

    'discover.templates': 'Templates',
    'discover.addPlan': 'Add to my plan',
    'discover.added': 'Added to your plan. Check the Routines tab.',

    'history.title': 'History',

    'settings.profile': 'Profile',
    'settings.displayName': 'Display name',
    'settings.timezone': 'Timezone',
    'settings.wake': 'Wake time (HH:MM)',
    'settings.sleep': 'Sleep time (HH:MM)',
    'settings.tone': 'Reminder tone',
    'settings.saved': 'Saved.',
    'settings.data': 'Data',
    'settings.exportJson': 'Export JSON',
    'settings.importJson': 'Import JSON',
    'settings.deleteAll': 'Delete All',
    'settings.confirmDeleteAll': 'Delete all your data?',
    'settings.calendar': 'Calendar',
    'settings.downloadIcs': 'Download .ics',
    'settings.language': 'Language',

    'tone.subtle': 'Subtle',
    'tone.normal': 'Normal',
    'tone.coachy': 'Coachy',
  },
  he: {
    'app.title': 'רותם פלואודיי – חינם v2.4',
    'tab.today': 'היום',
    'tab.routines': 'שגרות',
    'tab.habits': 'הרגלים',
    'tab.discover': 'גילוי',
    'tab.history': 'היסטוריה',
    'tab.settings': 'הגדרות',

    'greet.hello': 'היי',
    'today.noRoutine': 'אין שגרה פעילה לפרק הזמן הזה.',
    'today.routineReady': 'השגרה שלך מוכנה.',
    'today.moodNotePlaceholder': 'הערה אופציונלית...',
    'today.logMood': 'שמירת מצב רוח',
    'today.progress': 'היום',
    'today.streak': 'רצף',

    'btn.exportCsv': 'ייצוא CSV',
    'section.plannedSteps': 'שלבים מתוכננים',
    'section.noSteps': 'אין שלבים.',
    'section.habits': 'הרגלים',
    'section.noHabits': 'אין הרגלים להיום.',

    'step.start': 'התחל',
    'step.pause': 'הפסקה',
    'step.complete': 'הושלם',
    'step.skip': 'דלג',
    'step.target': 'יעד',

    'run.running': 'מריץ',
    'run.done': 'סיימנו!',
    'run.backToday': 'חזרה להיום',
    'run.notFound': 'השגרה לא נמצאה.',

    'routines.title': 'השגרות שלך',
    'routines.new': 'שגרה חדשה',
    'routines.active': 'פעיל',
    'routines.period': 'פרק זמן',
    'routines.steps': 'שלבים',
    'routines.editTitleNew': 'יצירת שגרה',
    'routines.editTitle': 'עריכת שגרה',
    'routines.step.required': 'חובה',
    'btn.save': 'שמור',
    'btn.cancel': 'בטל',
    'btn.edit': 'ערוך',
    'btn.delete': 'מחק',
    'confirm.deleteRoutine': 'למחוק את השגרה?',

    'habits.title': 'ההרגלים שלך',
    'habits.new': 'הרגל חדש',
    'habits.archived': 'בארכיון',
    'habits.editTitleNew': 'יצירת הרגל',
    'habits.editTitle': 'עריכת הרגל',
    'habits.cadence': 'תדירות',
    'habits.goal': 'יעד',
    'confirm.deleteHabit': 'למחוק את ההרגל?',
    'btn.done': 'בוצע',

    'discover.templates': 'תבניות',
    'discover.addPlan': 'הוסף לתוכנית שלי',
    'discover.added': 'נוסף לתוכנית. בדוק בלשונית "שגרות".',

    'history.title': 'היסטוריה',

    'settings.profile': 'פרופיל',
    'settings.displayName': 'שם תצוגה',
    'settings.timezone': 'אזור זמן',
    'settings.wake': 'שעת קימה (HH:MM)',
    'settings.sleep': 'שעת שינה (HH:MM)',
    'settings.tone': 'סגנון תזכורות',
    'settings.saved': 'נשמר.',
    'settings.data': 'נתונים',
    'settings.exportJson': 'ייצוא JSON',
    'settings.importJson': 'ייבוא JSON',
    'settings.deleteAll': 'מחיקת הכול',
    'settings.confirmDeleteAll': 'למחוק את כל הנתונים שלך?',
    'settings.calendar': 'לוח שנה',
    'settings.downloadIcs': 'הורדת ‎.ics',
    'settings.language': 'שפה',

    'tone.subtle': 'עדין',
    'tone.normal': 'רגיל',
    'tone.coachy': 'מעודד',
  }
}

export function getLang(): Lang {
  const prof = db.getProfile()
  const pref = prof?.locale as Lang | undefined
  if (pref === 'he' || pref === 'en') return pref
  const auto = navigator.language?.toLowerCase().startsWith('he') ? 'he' : 'en'
  setLang(auto)
  return auto
}

export function setLang(lang: Lang){
  try { window.dispatchEvent(new CustomEvent('flowday-lang', { detail: lang })); } catch {}
  const p = db.getProfile() || { userId:'local' }
  db.upsertProfile({ ...p, locale: lang })
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr'
}

export function initI18n(){
  const lang = getLang()
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr'
}

export function t(key: string): string {
  const lang = getLang()
  return dict[lang][key] ?? key
}
