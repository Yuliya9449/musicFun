import s from './PlaylistsPage.module.css'
import { useDeletePlaylistMutation, useFetchPlaylistsQuery } from '@/features/playlists/api/playlistsApi'
import { CreatePlaylistForm } from './CreatePlaylistForm/CreatePlaylistForm'
import { useForm } from 'react-hook-form'
import { useState, type ChangeEvent } from 'react'
import type { PlaylistSummary, UpdatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'
import { PlaylistItem } from '@/features/playlists/ui/PlaylistsPage/PlaylistItem/PlaylistItem'
import { EditPlaylistForm } from '@/features/playlists/ui/PlaylistsPage/EditPlaylistForm/EditPlaylistForm'
import { useDebounceValue } from '@/common/hooks'

export const PlaylistsPage = () => {
  const [currentPlaylistId, setCurrentPlaylistId] = useState<string | null>(null)
  const [searchValue, setSearchValue] = useState<string>('')
  const debouncedSearchValue = useDebounceValue(searchValue, 700)

  const { register, handleSubmit, reset } = useForm<UpdatePlaylistFormValues>()

  const [deletePlaylist] = useDeletePlaylistMutation()
  const { data, isLoading } = useFetchPlaylistsQuery({ search: debouncedSearchValue })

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

  const onChangeSearchValueHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value)
  }

  return (
    <div className={s.container}>
      <h1>Playlists page</h1>

      <>
        <input
          type={'search'}
          placeholder={'Search playlist by title'}
          value={searchValue}
          onChange={onChangeSearchValueHandler}
        />
      </>

      <CreatePlaylistForm />
      <div className={s.items}>
        {!isLoading && !data?.data.length && <p>Playlists not found</p>}
        {data?.data.map((playlist) => (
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
        ))}
      </div>
    </div>
  )
}
