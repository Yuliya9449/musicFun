import { Route, Routes } from 'react-router'
import { MainPage } from '@/app/ui/MainPage/MainPage'
import { PlaylistsPage } from '@/features/playlists/ui/PlaylistsPage/PlaylistsPage'
import { TracksPage } from '@/features/tracks/ui/TracksPage/TracksPage'
import { ProfilePage } from '@/features/auth/ui/ProfilePage/ProfilePage'
import { PageNotFound } from '@/common/components'
import { OAuthCallback } from '@/features/auth/ui/OAuthCallback/OAuthCallback'
import { RoutePath } from '@/common/constants'

export const Routing = () => (
  <Routes>
    <Route path={RoutePath.Main} element={<MainPage />} />
    <Route path={RoutePath.Playlists} element={<PlaylistsPage />} />
    <Route path={RoutePath.Tracks} element={<TracksPage />} />
    <Route path={RoutePath.Profile} element={<ProfilePage />} />
    <Route path={RoutePath.OAuthRedirect} element={<OAuthCallback />} />
    <Route path={RoutePath.NotFound} element={<PageNotFound />} />
  </Routes>
)
