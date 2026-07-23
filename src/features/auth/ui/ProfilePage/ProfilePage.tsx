import styles from './ProfilePage.module.css'
import { useGetMeQuery } from '@/features/auth/api/authApi'
import { useFetchPlaylistsQuery } from '@/features/playlists/api/playlistsApi'
import { PlaylistsList } from '@/features/playlists/ui/PlaylistsPage/PlaylistsList/PlaylistsList'
import { CreatePlaylistForm } from '@/features/playlists/ui/PlaylistsPage/CreatePlaylistForm/CreatePlaylistForm'

export const ProfilePage = () => {
  const { data: currentUser, isLoading: isCurrentUserLoading } = useGetMeQuery(undefined)
  const { data: playlistsResponse, isLoading: isPlaylistsLoading } = useFetchPlaylistsQuery(
    { userId: currentUser?.userId },
    { skip: !currentUser },
  )

  // TODO loader
  if (isCurrentUserLoading) {
    return <span style={{ fontSize: '30px' }}>Skeleton loader...</span>
  }

  return (
    <div>
      <h1>{currentUser?.login} profile page</h1>

      <div className={styles.container}>
        <CreatePlaylistForm />
        <PlaylistsList playlists={playlistsResponse?.data || []} isPlaylistsLoading={isPlaylistsLoading} />
      </div>
    </div>
  )
}
