import s from './PlaylistsPage.module.css'
import { useDeletePlaylistMutation, useFetchPlaylistsQuery } from '@/features/playlists/api/playlistsApi'
import { CreatePlaylistForm } from './CreatePlaylistForm/CreatePlaylistForm'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import type { PlaylistSummary, UpdatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'
import { PlaylistItem } from '@/features/playlists/ui/PlaylistsPage/CreatePlaylistForm/PlaylistItem/PlaylistItem'
import { EditPlaylistForm } from '@/features/playlists/ui/PlaylistsPage/EditPlaylistForm/EditPlaylistForm'

export const PlaylistsPage = () => {
  const { data } = useFetchPlaylistsQuery({})

  const [deletePlaylist] = useDeletePlaylistMutation()

  const { register, handleSubmit, reset } = useForm<UpdatePlaylistFormValues>()

  const [currentPlaylistId, setCurrentPlaylistId] = useState<string | null>(null)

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

  return (
    <div className={s.container}>
      <h1>Playlists page</h1>
      <CreatePlaylistForm />
      <div className={s.items}>
        {data?.data.map((playlist) => {
          return (
            <div className={s.item} key={playlist.id}>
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
          )
        })}
      </div>
    </div>
  )
}
