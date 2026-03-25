import { AccessDenied } from '../components/AccessDenied'
import type { CurrentUser, WithAuthorizationOptions, WithAuthorizationProps } from '../types/types'

export function withAuthorization<P extends Record<string, unknown> = Record<string, unknown>>(
  WrappedComponent: React.ComponentType<P & WithAuthorizationProps>,
  allowedRoles: string[],
  options: WithAuthorizationOptions = {}
): React.FC<P & WithAuthorizationProps> {
  const { fallback: FallbackComponent = AccessDenied } = options

  function AuthorizedComponent(props: P & WithAuthorizationProps) {
    const { currentUser } = props

    if (!currentUser) {
      return <FallbackComponent />
    }

    const hasAccess = hasRequiredRole(currentUser, allowedRoles)

    if (hasAccess) {
      return <WrappedComponent {...props} />
    }

    return <FallbackComponent />
  }

  const wrappedComponentName = WrappedComponent.displayName || WrappedComponent.name || 'Component'
  AuthorizedComponent.displayName = `withAuthorization(${wrappedComponentName})`

  return AuthorizedComponent
}

// Вспомогательная функция для проверки роли пользователя
function hasRequiredRole(currentUser: CurrentUser, allowedRoles: string[]): boolean {
  return currentUser.roles.some(role => allowedRoles.includes(role))
}
