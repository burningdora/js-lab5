/**
 * Генерирует уникальный идентификатор на основе времени и случайного числа.
 * @returns {string} Уникальный ID
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

/**
 * Форматирует дату в читаемый вид: ДД.ММ.ГГГГ ЧЧ:ММ
 * @param {Date} date - объект даты
 * @returns {string} Отформатированная строка даты
 */
export function formatDate(date) {
  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const y = date.getFullYear();
  const h = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  return `${d}.${m}.${y} ${h}:${min}`;
}

/**
 * Возвращает первые 4 слова из строки.
 * @param {string} text - полный текст
 * @returns {string} Краткое описание
 */
export function shortDescription(text) {
  return text.split(" ").slice(0, 4).join(" ");
}