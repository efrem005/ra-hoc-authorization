/**
 * Типизация ролей пользователя
 */
export type Role = 'admin' | 'user' | 'guest' | 'moderator' | string;

/**
 * Интерфейс текущего пользователя
 */
export interface CurrentUser {
  roles: Role[];
}

/**
 * Пропсы, которые HOC ожидает получить
 */
export interface WithAuthorizationProps {
  currentUser?: CurrentUser | null;
}

/**
 * Опции для настройки HOC
 */
export interface WithAuthorizationOptions {
  /** Компонент для отображения при отказе в доступе */
  fallback?: React.ComponentType;
}
