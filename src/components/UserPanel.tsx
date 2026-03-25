import type { WithAuthorizationProps } from '../types/types'

interface UserPanelProps extends WithAuthorizationProps {
  title?: string
}

/**
 * Пример компонента пользовательской панели, доступной обычным пользователям
 */
export function UserPanel({ title = 'Пользовательская панель' }: UserPanelProps) {
  return (
    <div className="user-panel">
      <h2>{title}</h2>
      <p>Добро пожаловать в личный кабинет!</p>
      <ul>
        <li>Просмотр профиля</li>
        <li>Редактирование настроек</li>
        <li>История заказов</li>
      </ul>
    </div>
  )
}
