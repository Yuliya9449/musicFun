import styles from './PlaylistsList.module.css'
import type { PlaylistSummary, UpdatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'
import { useForm } from 'react-hook-form'
import { useDeletePlaylistMutation } from '@/features/playlists/api/playlistsApi'
import { useState } from 'react'
import { EditPlaylistForm } from '@/features/playlists/ui/PlaylistsPage/EditPlaylistForm/EditPlaylistForm'
import { PlaylistItem } from '@/features/playlists/ui/PlaylistsPage/PlaylistItem/PlaylistItem'

type Props = {
  playlists: PlaylistSummary[]
  isPlaylistsLoading: boolean
}

export const PlaylistsList = ({ playlists, isPlaylistsLoading }: Props) => {
  const [currentPlaylistId, setCurrentPlaylistId] = useState<string | null>(null)

  const { register, handleSubmit, reset } = useForm<UpdatePlaylistFormValues>()

  const [deletePlaylist] = useDeletePlaylistMutation()

  const deletePlaylistHandler = (playlistId: string) => {
    if (confirm('Are you sure you want to delete the playlist?')) {
      deletePlaylist(playlistId)
    }
  }

  const showEditForm = (playlist: PlaylistSummary) => {
    setCurrentPlaylistId(playlist.id)
    reset({
      title: playlist.attributes.title,
      description: '',
      tagIds: playlist.attributes.tags.map((tag) => tag.id),
    })
  }

  const closeEditForm = () => {
    setCurrentPlaylistId(null)
  }

  const isPlaylistsEmpty = !isPlaylistsLoading && playlists.length === 0

  return (
    <div className={styles.items}>
      {isPlaylistsEmpty && <p>Playlists not found</p>}
      {playlists.map((playlist) => (
        <div className={styles.item} key={playlist.id}>
          {currentPlaylistId === playlist.id ? (
            <EditPlaylistForm
              register={register}
              closeEditForm={closeEditForm}
              currentPlaylistId={currentPlaylistId}
              setCurrentPlaylistId={setCurrentPlaylistId}
              handleSubmit={handleSubmit}
            />
          ) : (
            <PlaylistItem playlist={playlist} showEditForm={showEditForm} deletePlaylist={deletePlaylistHandler} />
          )}
        </div>
      ))}
    </div>
  )
}
