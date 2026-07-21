import styles from './Header.module.css'
import { NavLink } from 'react-router'
import { RoutePath } from '@/common/constants'
import { useGetMeQuery, useLogoutMutation } from '@/features/auth/api/authApi'
import { OAuthLogin } from '@/features/auth/ui/OAuthLogin/OAuthLogin'

const navItems = [
  { to: RoutePath.Main, label: 'Main' },
  { to: RoutePath.Playlists, label: 'Playlists' },
  { to: RoutePath.Tracks, label: 'Tracks' },
  { to: RoutePath.Profile, label: 'Profile' },
]

export const Header = () => {
  const { data: currentUser } = useGetMeQuery(undefined)
  const [logout] = useLogoutMutation()

  return (
    <header className={styles.container}>
      <nav>
        <ul className={styles.list}>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={({ isActive }) => `link ${isActive ? styles.activeLink : ''}`}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {currentUser ? (
        <div className={styles.userContainer}>
          <span>{currentUser.login}</span>
          <button type={'button'} onClick={() => logout()}>
            logout
          </button>
        </div>
      ) : (
        <OAuthLogin />
      )}
    </header>
  )
}
