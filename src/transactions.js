import { generateId } from "./utils.js";

/**
 * Массив всех транзакций.
 * @type {Array<Object>}
 */
export let transactions = [];

/**
 * Создаёт объект транзакции и добавляет его в массив.
 * @param {number} amount - Сумма транзакции
 * @param {string} category - Категория транзакции
 * @param {string} description - Описание транзакции
 * @returns {Object} Созданный объект транзакции
 */
export function addTransaction(amount, category, description) {
  const transaction = {
    id: generateId(),
    date: new Date(),
    amount: Number(amount),
    category,
    description,
  };
  transactions.push(transaction);
  return transaction;
}

/**
 * Удаляет транзакцию из массива по ID.
 * @param {string} id - ID транзакции для удаления
 */
export function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
}

/**
 * Подсчитывает итоговую сумму всех транзакций.
 * @returns {number} Итоговая сумма
 */
export function calculateTotal() {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}