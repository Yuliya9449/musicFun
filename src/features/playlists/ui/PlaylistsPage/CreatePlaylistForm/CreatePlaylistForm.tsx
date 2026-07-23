import styles from './CreatePlaylistForm.module.css'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { useCreatePlaylistMutation } from '@/features/playlists/api/playlistsApi'
import { zodResolver } from '@hookform/resolvers/zod'
import { createPlaylistFormSchema } from '@/features/playlists/model/playlists.schemas'
import type { CreatePlaylistFormValues } from '@/features/playlists/api/playlistsApi.types'

export const CreatePlaylistForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePlaylistFormValues>({
    resolver: zodResolver(createPlaylistFormSchema),
  })
  const [createPlaylist] = useCreatePlaylistMutation()

  const onSubmit: SubmitHandler<CreatePlaylistFormValues> = (attributes) => {
    createPlaylist({ data: { type: 'playlists', attributes } })
      .unwrap()
      .then(() => {
        reset()
      })
      .catch((error) => {
        console.error(error)
      })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Create new playlist</h2>
      <div>
        <input {...register('title')} placeholder={'title'} />
        {errors.title && <span className={styles.error}>{errors.title.message}</span>}
      </div>
      <div>
        <input {...register('description')} placeholder={'description'} />
        {errors.description && <span className={styles.error}>{errors.description.message}</span>}
      </div>
      <button type="submit">create playlist</button>
    </form>
  )
}
