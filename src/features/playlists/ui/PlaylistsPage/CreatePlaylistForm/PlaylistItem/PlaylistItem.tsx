import type { PlaylistSummary } from '@/features/playlists/api/playlistsApi.types'

type Props = {
  playlist: PlaylistSummary
  showEditForm: (playlist: PlaylistSummary) => void
  deletePlaylist: (playlistId: string) => void
}

export const PlaylistItem = ({ playlist, showEditForm, deletePlaylist }: Props) => {
  return (
    <div>
      <div>title: {playlist.attributes.title}</div>
      <div>userName: {playlist.attributes.user.name}</div>
      <button onClick={() => showEditForm(playlist)}>update</button>
      <button onClick={() => deletePlaylist(playlist.id)}>delete</button>
    </div>
  )
}
