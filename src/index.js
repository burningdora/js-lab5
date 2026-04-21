import { addTransaction, transactions } from "./transactions.js";
import { renderRow, setupTableEvents } from "./ui.js";

/**
 * Инициализация обработчика событий таблицы.
 * Передаём функцию-геттер чтобы всегда получать актуальный массив.
 */
setupTableEvents(() => transactions);

const form = document.getElementById("transaction-form");
const errorMsg = document.getElementById("form-error");

/**
 * Обработчик отправки формы.
 * Валидирует данные и добавляет транзакцию.
 * @param {Event} e - событие submit
 */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value.trim();

  // Валидация формы
  if (!amount || !category || !description) {
    errorMsg.textContent = "Заполни все поля!";
    return;
  }

  if (isNaN(Number(amount)) || Number(amount) === 0) {
    errorMsg.textContent = "Введи корректную ненулевую сумму!";
    return;
  }

  // Очищаем ошибку
  errorMsg.textContent = "";

  // Создаём транзакцию и рендерим строку
  const transaction = addTransaction(amount, category, description);
  renderRow(transaction);

  // Сбрасываем форму
  form.reset();
});