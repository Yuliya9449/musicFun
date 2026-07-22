import styles from './PlaylistsList.module.css'
import type { PlaylistSummary } from '@/features/playlists/api/playlistsApi.types'
import { useDeletePlaylistMutation } from '@/features/playlists/api/playlistsApi'
import { useState } from 'react'
import { EditPlaylistForm } from '@/features/playlists/ui/PlaylistsPage/PlaylistsList/EditPlaylistForm/EditPlaylistForm'
import { PlaylistItem } from '@/features/playlists/ui/PlaylistsPage/PlaylistsList/PlaylistItem/PlaylistItem'

type Props = {
  playlists: PlaylistSummary[]
  isPlaylistsLoading: boolean
}

export const PlaylistsList = ({ playlists, isPlaylistsLoading }: Props) => {
  const [currentPlaylistId, setCurrentPlaylistId] = useState<string | null>(null)

  const [deletePlaylist] = useDeletePlaylistMutation()

  const deletePlaylistHandler = (playlistId: string) => {
    if (confirm('Are you sure you want to delete the playlist?')) {
      deletePlaylist(playlistId)
    }
  }

  const isPlaylistsEmpty = !isPlaylistsLoading && playlists.length === 0

  // TODO loader
  if (isPlaylistsLoading) {
    return <span style={{ fontSize: '30px' }}>Playlists loading...</span>
  }

  return (
    <div className={styles.items}>
      {isPlaylistsEmpty && <p>Playlists not found</p>}
      {playlists.map((playlist) => (
        <div className={styles.item} key={playlist.id}>
          {currentPlaylistId === playlist.id ? (
            <EditPlaylistForm
              title={playlist.attributes.title}
              tags={playlist.attributes.tags}
              currentPlaylistId={currentPlaylistId}
              closeEditForm={() => setCurrentPlaylistId(null)}
            />
          ) : (
            <PlaylistItem
              playlist={playlist}
              showEditForm={() => setCurrentPlaylistId(playlist.id)}
              deletePlaylist={deletePlaylistHandler}
            />
          )}
        </div>
      ))}
    </div>
  )
}
