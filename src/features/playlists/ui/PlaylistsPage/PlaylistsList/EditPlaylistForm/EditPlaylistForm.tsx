import { type SubmitHandler, useForm } from 'react-hook-form'
import type { UpdatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'
import { useUpdatePlaylistMutation } from '@/features/playlists/api/playlistsApi'
import type { Tag } from '@/common/types'
import { toast } from 'react-toastify'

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

  const onSubmit: SubmitHandler<UpdatePlaylistFormValues> = async (formData) => {
    if (!currentPlaylistId) return
    try {
      await updatePlaylist({
        playlistId: currentPlaylistId,
        body: { data: { type: 'playlists', attributes: formData } },
      }).unwrap()
      closeEditForm()
    } catch (error) {
      console.error('Failed to update playlist:', error)
      toast.error('Failed to update playlist. Try later.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} placeholder={'title'} />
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
