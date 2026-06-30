import { type SubmitHandler, type UseFormHandleSubmit, type UseFormRegister } from 'react-hook-form'
import type { UpdatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'
import { useUpdatePlaylistMutation } from '@/features/playlists/api/playlistsApi'

type Props = {
  currentPlaylistId: string
  register: UseFormRegister<UpdatePlaylistFormValues>
  handleSubmit: UseFormHandleSubmit<UpdatePlaylistFormValues>
  closeEditForm: () => void
  setCurrentPlaylistId: (playlistId: null) => void
}

export const EditPlaylistForm = ({
  register,
  closeEditForm,
  handleSubmit,
  currentPlaylistId,
  setCurrentPlaylistId,
}: Props) => {
  const [updatePlaylist] = useUpdatePlaylistMutation()

  const onSubmit: SubmitHandler<UpdatePlaylistFormValues> = (formData) => {
    if (!currentPlaylistId) return

    updatePlaylist({ playlistId: currentPlaylistId, body: { data: { type: 'playlists', attributes: formData } } })
      .unwrap()
      .then(() => setCurrentPlaylistId(null))
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} placeholder={'title'} />
      <input {...register('description')} placeholder={'description'} />
      <button type={'submit'}>save</button>
      <button type={'button'} onClick={() => closeEditForm()}>
        cancel
      </button>
    </form>
  )
}
