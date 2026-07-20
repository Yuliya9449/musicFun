import s from './Header.module.css'
import { NavLink } from 'react-router'
import { RoutePath } from '@/common/constants'
import { useGetMeQuery } from '@/features/auth/api/authApi'
import { Login } from '@/features/auth/ui/Login/Login'

const navItems = [
  { to: RoutePath.Main, label: 'Main' },
  { to: RoutePath.Playlists, label: 'Playlists' },
  { to: RoutePath.Tracks, label: 'Tracks' },
  { to: RoutePath.Profile, label: 'Profile' },
]

export const Header = () => {
  const { data: meResponse } = useGetMeQuery()

  return (
    <header className={s.container}>
      <nav>
        <ul className={s.list}>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={({ isActive }) => `link ${isActive ? s.activeLink : ''}`}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {meResponse ? meResponse.login : <Login />}
    </header>
  )
}
