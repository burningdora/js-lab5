import { removeTransaction, calculateTotal } from "./transactions.js";
import { formatDate, shortDescription } from "./utils.js";

const tableBody = document.getElementById("table-body");
const totalEl = document.getElementById("total");
const detailsBlock = document.getElementById("details-block");

/**
 * Добавляет строку транзакции в таблицу.
 * Зелёная строка если сумма положительная, красная если отрицательная.
 * @param {Object} transaction - Объект транзакции
 */
export function renderRow(transaction) {
  const tr = document.createElement("tr");
  tr.className = transaction.amount >= 0 ? "row-income" : "row-expense";
  tr.dataset.id = transaction.id;

  tr.innerHTML = `
    <td>${formatDate(transaction.date)}</td>
    <td>${transaction.category}</td>
    <td>${shortDescription(transaction.description)}</td>
    <td><button class="btn-delete" data-id="${transaction.id}">Удалить</button></td>
  `;

  tableBody.appendChild(tr);
  updateTotal();
}

/**
 * Обновляет отображение итоговой суммы на странице.
 */
export function updateTotal() {
  const total = calculateTotal();
  totalEl.textContent = total;
  totalEl.style.color = total >= 0 ? "#16a34a" : "#dc2626";
}

/**
 * Показывает полное описание транзакции под таблицей.
 * @param {Object} transaction - Объект транзакции
 */
export function showDetails(transaction) {
  detailsBlock.innerHTML = `
    <strong>Подробности транзакции:</strong><br/>
     Дата: ${formatDate(transaction.date)}<br/>
     Категория: ${transaction.category}<br/>
     Описание: ${transaction.description}<br/>
     Сумма: <strong style="color:${transaction.amount >= 0 ? '#16a34a' : '#dc2626'}">${transaction.amount} ₽</strong>
  `;
}

/**
 * Настраивает делегирование событий на таблице.
 * Удаление по кнопке и показ деталей по клику на строку.
 * @param {Function} getTransactions - функция возвращающая актуальный массив транзакций
 */
export function setupTableEvents(getTransactions) {
  tableBody.addEventListener("click", (e) => {

    // Клик на кнопку Удалить
    if (e.target.classList.contains("btn-delete")) {
      e.stopPropagation();
      const id = e.target.dataset.id;
      removeTransaction(id);
      const row = tableBody.querySelector(`tr[data-id="${id}"]`);
      if (row) row.remove();
      updateTotal();
      detailsBlock.innerHTML = "<p>Транзакция удалена</p>";
      return;
    }

    // Клик на строку — показываем детали
    const row = e.target.closest("tr");
    if (row && row.dataset.id) {
      const id = row.dataset.id;
      const transaction = getTransactions().find(t => t.id === id);
      if (transaction) showDetails(transaction);
    }
  });
}