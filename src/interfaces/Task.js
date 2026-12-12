/**
 * Plan (görev) veri modeli (interface).
 * JavaScript'te TypeScript interface'i olmadığı için yapı JSDoc ile tanımlanır.
 *
 * @typedef {Object} Task
 * @property {string}  id          Benzersiz kimlik
 * @property {string}  title       Plan başlığı
 * @property {string}  description Not / açıklama (isteğe bağlı)
 * @property {'travel'|'sport'|'gift'|'health'|'social'|'home'} category Kategori
 * @property {string}  dueDate     Son tarih (YYYY-AA-GG, boş olabilir)
 * @property {'low'|'medium'|'high'} priority Öncelik
 * @property {boolean} completed   Tamamlandı mı?
 * @property {string}  createdAt   Oluşturulma tarihi (ISO)
 */

export const CATEGORIES = {
  travel: { label: 'Seyahat', emoji: '✈️' },
  sport: { label: 'Spor', emoji: '🧗' },
  gift: { label: 'Hediye', emoji: '🎁' },
  health: { label: 'Sağlık', emoji: '🩺' },
  social: { label: 'Sosyal', emoji: '🎉' },
  home: { label: 'Ev & Yaşam', emoji: '🏠' },
}

export const PRIORITIES = {
  low: { label: 'Düşük', className: 'text-forest ring-1 ring-forest/40' },
  medium: { label: 'Orta', className: 'bg-teal text-cream' },
  high: { label: 'Yüksek', className: 'bg-accent text-cream' },
}

export const FILTERS = {
  all: 'Tümü',
  active: 'Yapılacak',
  completed: 'Tamamlanan',
}

function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())
}

/**
 * Yeni bir plan nesnesi oluşturur.
 * @returns {Task}
 */
export function createTask({ title, description = '', category = 'home', dueDate = '', priority = 'medium' }) {
  return {
    id: uid(),
    title: title.trim(),
    description: description.trim(),
    category,
    dueDate,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  }
}

function inDays(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  const pad = (x) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** İlk açılışta gösterilen örnek planlar */
export function getSampleTasks() {
  return [
    { title: 'Yılbaşı hediyesini paketlet', description: 'Mağazanın hediye paketi kapanmadan git, kurdele rengini unutma', category: 'gift', dueDate: inDays(4), priority: 'high' },
    { title: 'Mart tatili için uçak bileti al', description: 'Fiyat alarmı kur, bagaj hakkı dahil olanı seç', category: 'travel', dueDate: inDays(18), priority: 'high' },
    { title: 'Bouldering kursuna üye ol', description: 'Başlangıç seviyesi hafta sonu grubu, deneme dersi var mı sor', category: 'sport', dueDate: inDays(5), priority: 'medium' },
    { title: 'Diş hekimi randevusu al', description: 'Yıllık kontrol', category: 'health', dueDate: inDays(30), priority: 'medium' },
    { title: 'Arkadaşlarla yılbaşı yemeği için yer ayırt', description: '6 kişilik masa', category: 'social', dueDate: inDays(9), priority: 'medium' },
    { title: 'Dolaptaki kışlıkları düzenle', description: '', category: 'home', dueDate: '', priority: 'low' },
  ].map((t, i) => ({ ...createTask(t), completed: false, createdAt: new Date(Date.now() - i * 1000).toISOString() }))
}

/** Son tarihe kalan gün sayısı (bugün = 0, geçmiş < 0) */
export function daysLeft(dueDate) {
  if (!dueDate) return null
  const [y, m, d] = dueDate.split('-').map(Number)
  const due = new Date(y, m - 1, d)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((due - today) / 86400000)
}

/**
 * Aciliyet eşikleri: önceliği yüksek bir plan için "X gün kaldı" bilgisi
 * daha erken vurgulanmaya başlar, düşük öncelikli plan ancak çok yaklaşınca vurgulanır.
 * Eşiğin dışında kalan planlarda gün bilgisi sönük, küçük bir metin olarak kalır.
 */
export const URGENCY_THRESHOLD_DAYS = { high: 21, medium: 10, low: 4 }

/**
 * Plan için aciliyet seviyesini hesaplar.
 * Kalan gün eşiğe girdikçe vurgu artar: mild → strong → critical.
 * Geciken ve bugün olan planlar her zaman critical'dır.
 * Tamamlanan planlar vurgulanmaz.
 *
 * @param {Task} task
 * @returns {{ level: 'none'|'mild'|'strong'|'critical', left: number|null }}
 */
export function getUrgency(task) {
  const left = daysLeft(task.dueDate)
  if (left === null || task.completed) return { level: 'none', left }
  if (left <= 0) return { level: 'critical', left }

  const threshold = URGENCY_THRESHOLD_DAYS[task.priority] ?? URGENCY_THRESHOLD_DAYS.medium
  if (left > threshold) return { level: 'none', left }

  const closeness = 1 - left / threshold // 0 (eşikte) → 1 (bugüne çok yakın)
  if (closeness < 0.34) return { level: 'mild', left }
  if (closeness < 0.67) return { level: 'strong', left }
  return { level: 'critical', left }
}
