/**
 * Компонент-заглушка для отображения при отказе в доступе
 */
export function AccessDenied() {
  return (
    <div className="access-denied">
      <h2>Доступ запрещён</h2>
      <p>У вас нет прав для просмотра этого раздела.</p>
    </div>
  )
}
