import { Route, Routes } from 'react-router'
import { MainPage } from '@/app/ui/MainPage/MainPage'
import { PlaylistsPage } from '@/features/playlists/ui/PlaylistsPage/PlaylistsPage'
import { TracksPage } from '@/features/tracks/ui/TracksPage/TracksPage'
import { ProfilePage } from '@/features/auth/ui/ProfilePage/ProfilePage'
import { PageNotFound } from '@/common/components'
import { OAuthCallback } from '@/features/auth/ui/OAuthCallback/OAuthCallback'
import { useGetMeQuery } from '@/features/auth/api/authApi'
import { RoutePath } from '@/common/enums'
import { ProtectedRoute } from './ProtectedRoute'

export const Routing = () => {
  const { data: currentUser, isLoading: isCurrentUserLoading } = useGetMeQuery()
  return (
    <Routes>
      <Route path={RoutePath.Main} element={<MainPage />} />
      <Route path={RoutePath.Playlists} element={<PlaylistsPage />} />
      <Route path={RoutePath.Tracks} element={<TracksPage />} />

      <Route element={<ProtectedRoute isAllowed={!!currentUser} isLoading={isCurrentUserLoading} />}>
        <Route path={RoutePath.Profile} element={<ProfilePage />} />
      </Route>

      <Route path={RoutePath.OAuthRedirect} element={<OAuthCallback />} />
      <Route path={RoutePath.NotFound} element={<PageNotFound />} />
    </Routes>
  )
}
