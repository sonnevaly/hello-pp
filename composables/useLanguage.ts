import languages from '~/content/languages.json'
import type en from '~/content/ui/en.json'
import type { Localized } from './useContent'

type UiKey = keyof typeof en

const ui = import.meta.glob<Partial<Record<UiKey, string>>>('../content/ui/*.json', {
  eager: true,
  import: 'default',
})

const STORAGE_KEY = 'hello-pp-language'
const isSupported = (code?: string | null) => languages.some((l) => l.code === code)

export function useLanguage() {
  const lang = useState('lang', () => 'en')

  /** Picks the current language from a content field, or English if it is missing. */
  function pick<T>(field: Localized<T>): T {
    const value = field[lang.value] as T | undefined
    const isEmpty = !value || (Array.isArray(value) && !value.length)
    return isEmpty ? field.en : value
  }

  /** Interface text from content/ui/<language>.json. Numbers replace {placeholders}. */
  function t(key: UiKey, numbers: Record<string, number> = {}): string {
    const text = ui[`../content/ui/${lang.value}.json`]?.[key] || ui['../content/ui/en.json']?.[key] || key
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in numbers ? formatNumber(numbers[name]!) : match))
  }

  /** Not every browser knows Khmer numerals, so they are mapped here. */
  function formatNumber(value: number): string {
    return lang.value === 'km' ? String(value).replace(/\d/g, (d) => '០១២៣៤៥៦៧៨៩'[Number(d)]!) : String(value)
  }

  function setLanguage(code: string) {
    if (!isSupported(code)) return
    lang.value = code
    // Storage can be blocked in private browsing; the switch still works for this visit.
    try { localStorage.setItem(STORAGE_KEY, code) } catch {}
  }

  /** Saved choice first, then the phone's own language. Call in the browser only. */
  function restoreLanguage() {
    let saved: string | null = null
    try { saved = localStorage.getItem(STORAGE_KEY) } catch {}
    const preferred = [saved, ...navigator.languages.map((l) => l.split('-')[0])]
    lang.value = preferred.find(isSupported) || 'en'
  }

  return { lang, languages, pick, t, formatNumber, setLanguage, restoreLanguage }
}
