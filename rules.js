function state(row, date) {
  if (row.done) return 'Исполнено';
  const days = (Date.parse(row.due) - Date.parse(date)) / 86400000;
  if (!Number.isInteger(days)) throw Error('Проверьте даты');
  if (days < 0) return 'Просрочено';
  if (!days) return 'Сегодня';
  return days <= 7 ? 'На неделе' : 'Позже';
}
if (typeof module !== 'undefined') module.exports = state;
