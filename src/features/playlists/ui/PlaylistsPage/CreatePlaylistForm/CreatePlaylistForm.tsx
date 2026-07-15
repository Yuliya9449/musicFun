import { type SubmitHandler, useForm } from 'react-hook-form'
import { useCreatePlaylistMutation } from '@/features/playlists/api/playlistsApi'

type Props = {
  returnToFirstPage: () => void
}

export const CreatePlaylistForm = ({ returnToFirstPage }: Props) => {
  const { register, handleSubmit, reset } = useForm<{ title: string; description: string }>()
  const [createPlaylist] = useCreatePlaylistMutation()

  const onSubmit: SubmitHandler<{ title: string; description: string }> = (attributes) => {
    createPlaylist({ data: { type: 'playlists', attributes } })
      .unwrap()
      .then(() => {
        reset()
        returnToFirstPage()
      })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Create new playlist</h2>
      <div>
        <input {...register('title')} placeholder={'title'} />
      </div>
      <div>
        <input {...register('description')} placeholder={'description'} />
      </div>
      <button>create playlist</button>
    </form>
  )
}
