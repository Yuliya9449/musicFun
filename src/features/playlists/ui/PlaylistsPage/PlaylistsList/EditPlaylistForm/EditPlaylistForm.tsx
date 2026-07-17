import { type SubmitHandler, useForm } from 'react-hook-form'
import type { UpdatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'
import { useUpdatePlaylistMutation } from '@/features/playlists/api/playlistsApi'
import type { Tag } from '@/common/types'

type Props = {
  title: string
  tags: Tag[]
  currentPlaylistId: string
  closeEditForm: () => void
}

export const EditPlaylistForm = ({ title, tags, closeEditForm, currentPlaylistId }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<UpdatePlaylistFormValues>({
    defaultValues: {
      title,
      description: '',
      tagIds: tags.map((tag) => tag.id),
    },
  })

  const [updatePlaylist] = useUpdatePlaylistMutation()

  const onSubmit: SubmitHandler<UpdatePlaylistFormValues> = (formData) => {
    if (!currentPlaylistId) return
    updatePlaylist({
      playlistId: currentPlaylistId,
      body: { data: { type: 'playlists', attributes: formData } },
    })
    closeEditForm()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} placeholder={'title'} autoFocus />
      <input {...register('description')} placeholder={'description'} />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </button>
      <button type={'button'} onClick={() => closeEditForm()} disabled={isSubmitting}>
        Cancel
      </button>
    </form>
  )
}
