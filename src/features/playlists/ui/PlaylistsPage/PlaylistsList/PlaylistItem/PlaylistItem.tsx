import type { PlaylistSummary } from '@/features/playlists/api/playlistsApi.types'
import { PlaylistCover } from '@/features/playlists/ui/PlaylistsPage/PlaylistsList/PlaylistItem/PlaylistCover/PlaylistCover'
import { PlaylistDescription } from '@/features/playlists/ui/PlaylistsPage/PlaylistsList/PlaylistItem/PlaylistDescription/PlaylistDescription'

type Props = {
  playlist: PlaylistSummary
  showEditForm: (playlist: PlaylistSummary) => void
  deletePlaylist: (playlistId: string) => void
}

export const PlaylistItem = ({ playlist, showEditForm, deletePlaylist }: Props) => {
  return (
    <div>
      <PlaylistCover playlistId={playlist.id} images={playlist.attributes.images} />
      <PlaylistDescription playlistSummaryAttributes={playlist.attributes} />
      <button onClick={() => showEditForm(playlist)}>update</button>
      <button onClick={() => deletePlaylist(playlist.id)}>delete</button>
    </div>
  )
}
