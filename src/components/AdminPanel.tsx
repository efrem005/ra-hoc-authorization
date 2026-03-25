import type { WithAuthorizationProps } from '../types/types'

interface AdminPanelProps extends WithAuthorizationProps {
  title?: string
}

/**
 * Пример компонента админ-панели, защищённого HOC
 */
export function AdminPanel({ title = 'Панель администратора' }: AdminPanelProps) {
  return (
    <div className="admin-panel">
      <h2>{title}</h2>
      <p>Добро пожаловать в панель администратора!</p>
      <ul>
        <li>Управление пользователями</li>
        <li>Настройки системы</li>
        <li>Просмотр логов</li>
      </ul>
    </div>
  )
}
