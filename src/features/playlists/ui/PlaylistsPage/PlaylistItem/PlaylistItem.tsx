import defaultCover from '@/assets/images/default-playlist-cover.png'
import s from './PlaylistItem.module.css'
import type { PlaylistSummary } from '@/features/playlists/api/playlistsApi.types'
import { useUploadPlaylistCoverMutation } from '@/features/playlists/api/playlistsApi'
import type { ChangeEvent } from 'react'

type Props = {
  playlist: PlaylistSummary
  showEditForm: (playlist: PlaylistSummary) => void
  deletePlaylist: (playlistId: string) => void
}

export const PlaylistItem = ({ playlist, showEditForm, deletePlaylist }: Props) => {
  const [uploadPlaylistCover] = useUploadPlaylistCoverMutation()

  const originalCover = playlist.attributes.images.main.find((img) => img.type === 'original')
  const src = originalCover ? originalCover.url : defaultCover

  const uploadCoverHandler = (event: ChangeEvent<HTMLInputElement>) => {
    const maxSize = 1024 * 1024 // 1 MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif']

    const file = event.target.files?.length && event.target.files[0]
    if (!file) return
    if (!allowedTypes.includes(file.type)) {
      alert('Only JPEG, PNG or GIF images are allowed')
      return
    }
    if (file.size > maxSize) {
      alert(`The file is too large. Max size is ${Math.round(maxSize / 1024)} KB`)
      return
    }

    uploadPlaylistCover({ playlistId: playlist.id, file })
  }

  return (
    <div>
      <img src={src} alt={'cover'} width={'240px'} className={s.cover} />
      <input type={'file'} accept={'image/jpeg,image/png,image/gif'} onChange={uploadCoverHandler} />
      <div>title: {playlist.attributes.title}</div>
      <div>userName: {playlist.attributes.user.name}</div>
      <button onClick={() => showEditForm(playlist)}>update</button>
      <button onClick={() => deletePlaylist(playlist.id)}>delete</button>
    </div>
  )
}

// 0
// :
// {,…}
// fileSize
//   :
//   609784
// height
//   :
//   552
// type
//   :
//   "original"
// url
//   :
//   "https://production-it-incubator.s3.eu-central-1.amazonaws.com/apihub-spotifun/Image/2fa37c13-7ab5-4f28-846a-2d5530d0e7ee_Screenshot_1.png"
// width
//   :
//   552
// 1
// :
// {,…}
// fileSize
//   :
//   7667
// height
//   :
//   48
// type
//   :
//   "thumbnail"
// url
//   :
//   "https://production-it-incubator.s3.eu-central-1.amazonaws.com/apihub-spotifun/Image/87dada76-5cb3-4608-851c-f9eaa7aacf4b_image.png"
// width
//   :
//   48
// 2
// :
// {,…}
// fileSize
//   :
//   64379
// height
//   :
//   156
// type
//   :
//   "medium"
// url
//   :
//   "https://production-it-incubator.s3.eu-central-1.amazonaws.com/apihub-spotifun/Image/e51a36bd-fc84-4f22-8ef0-81af0658c385_image.png"
// width
//   :
//   156
