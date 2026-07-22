import { Navigate, Outlet } from 'react-router'
import type { PropsWithChildren } from 'react'
import { RoutePath } from '@/common/enums'

type Props = PropsWithChildren<{
  isAllowed: boolean
  isLoading?: boolean
  redirectPath?: string
}>

export const ProtectedRoute = ({
  isAllowed,
  isLoading = false,
  redirectPath = RoutePath.Playlists,
  children,
}: Props) => {
  if (isLoading) {
    return <div style={{ textAlign: 'center', marginTop: '50px', fontSize: '24px' }}>Checking auth...</div>
  }

  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />
  }

  return <>{children ?? <Outlet />}</>
}
