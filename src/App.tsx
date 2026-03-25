import { useState } from 'react'
import './App.css'
import { AdminPanel } from './components/AdminPanel'
import { UserPanel } from './components/UserPanel'
import { withAuthorization } from './hoc/withAuthorization'
import type { CurrentUser } from './types/types'

// Создаём защищённые компоненты с помощью HOC
const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin'])
const UserPanelWithAuth = withAuthorization(UserPanel, ['user', 'admin'])

// Тестовые пользователи
const adminUser: CurrentUser = { roles: ['admin', 'user'] }
const regularUser: CurrentUser = { roles: ['user'] }
const guestUser: CurrentUser = { roles: ['guest'] }
const noUser = null

function App() {
  const [selectedUser, setSelectedUser] = useState<CurrentUser | null>(adminUser)

  return (
    <div className="app">
      <h1>HOC Контроль доступа</h1>

      <section className="user-selector">
        <h2>Выберите пользователя</h2>
        <div className="buttons">
          <button
            onClick={() => setSelectedUser(adminUser)}
            className={selectedUser === adminUser ? 'active' : ''}
          >
            Admin (admin, user)
          </button>
          <button
            onClick={() => setSelectedUser(regularUser)}
            className={selectedUser === regularUser ? 'active' : ''}
          >
            User (user)
          </button>
          <button
            onClick={() => setSelectedUser(guestUser)}
            className={selectedUser === guestUser ? 'active' : ''}
          >
            Guest (guest)
          </button>
          <button
            onClick={() => setSelectedUser(noUser)}
            className={selectedUser === noUser ? 'active' : ''}
          >
            Не авторизован
          </button>
        </div>
        <p className="current-user">
          Текущий пользователь: {selectedUser ? selectedUser.roles.join(', ') : 'отсутствует'}
        </p>
      </section>

      <section className="demo-section">
        <h2>Админ-панель (доступ: admin)</h2>
        <AdminPanelWithAuth currentUser={selectedUser} title="Админ-панель" />
      </section>

      <section className="demo-section">
        <h2>Пользовательская панель (доступ: user, admin)</h2>
        <UserPanelWithAuth currentUser={selectedUser} title="Личный кабинет" />
      </section>
    </div>
  )
}

export default App
