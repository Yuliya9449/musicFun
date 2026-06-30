import s from './PlaylistsPage.module.css'
import {
  useFetchPlaylistsQuery,
  useDeletePlaylistMutation,
  useUpdatePlaylistMutation,
} from '@/features/playlists/api/playlistsApi'
import { CreatePlaylistForm } from './CreatePlaylistForm/CreatePlaylistForm'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { useState } from 'react'
import type { PlaylistSummary, UpdatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'

export const PlaylistsPage = () => {
  const { data } = useFetchPlaylistsQuery({})

  const [deletePlaylist] = useDeletePlaylistMutation()
  const [updatePlaylist] = useUpdatePlaylistMutation()

  const { register, handleSubmit, reset } = useForm<UpdatePlaylistFormValues>()

  const [playlistId, setPlaylistId] = useState<string | null>(null)

  const deletePlaylistHandler = (playlistId: string) => {
    if (confirm('Are you sure you want to delete the playlist?')) {
      deletePlaylist(playlistId)
    }
  }

  const showEditForm = (playlist: PlaylistSummary) => {
    setPlaylistId(playlist.id)
    reset({
      title: playlist.attributes.title,
      description: '',
      tagIds: playlist.attributes.tags.map((tag) => tag.id),
    })
  }

  const closeEditForm = () => {
    setPlaylistId(null)
  }

  const onSubmit: SubmitHandler<UpdatePlaylistFormValues> = (formData) => {
    if (!playlistId) return

    updatePlaylist({ playlistId, body: { data: { type: 'playlists', attributes: formData } } })
      .unwrap()
      .then(() => setPlaylistId(null))
  }

  return (
    <div className={s.container}>
      <h1>Playlists page</h1>
      <CreatePlaylistForm />
      <div className={s.items}>
        {data?.data.map((playlist) => {
          return (
            <div className={s.item} key={playlist.id}>
              {playlistId === playlist.id ? (
                <form onSubmit={handleSubmit(onSubmit)}>
                  <input {...register('title')} placeholder={'title'} />
                  <input {...register('description')} placeholder={'description'} />
                  <button type={'submit'}>save</button>
                  <button type={'button'} onClick={() => closeEditForm()}>
                    cancel
                  </button>
                </form>
              ) : (
                <div>
                  <div>title: {playlist.attributes.title}</div>
                  <div>userName: {playlist.attributes.user.name}</div>
                  <button onClick={() => showEditForm(playlist)}>update</button>
                  <button onClick={() => deletePlaylistHandler(playlist.id)}>delete</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
