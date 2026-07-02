import type { PlaylistSummaryAttributes } from '@/features/playlists/api/playlistsApi.types'

type Props = {
  playlistSummaryAttributes: PlaylistSummaryAttributes
}

export const PlaylistDescription = ({ playlistSummaryAttributes }: Props) => {
  return (
    <>
      <div>title: {playlistSummaryAttributes.title}</div>
      <div>userName: {playlistSummaryAttributes.user.name}</div>
    </>
  )
}
