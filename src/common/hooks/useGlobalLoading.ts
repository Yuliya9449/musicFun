import { playlistsApi } from '@/features/playlists/api/playlistsApi'
import { tracksApi } from '@/features/tracks/api/tracksApi'
import { useAppSelector } from '@/common/hooks/useAppSelector'

const endpointsToSkipGlobalLoader = [playlistsApi.endpoints.fetchPlaylists.name, tracksApi.endpoints.fetchTracks.name]

export const useGlobalLoading = () => {
  return useAppSelector((state) => {
    const allApiQueries = Object.values(state.baseApi.queries || {})
    const allApiMutations = Object.values(state.baseApi.mutations || {})

    /**
     * Set of endpoint names that have been successfully loaded at least once.
     * Used to distinguish between initial page load and pagination/search requests.
     *
     * NOTE: We check `fulfilledTimeStamp` instead of `status === 'fulfilled'`.
     * During pagination or refetch or infiniteScroll, the query status immediately becomes 'pending'.
     * Checking for 'fulfilled' would fail at that exact moment.
     * `fulfilledTimeStamp` persists from the previous successful request,
     * reliably indicating that this endpoint has been loaded before.
     */
    const previouslyLoadedEndpointsSet = allApiQueries.reduce((acc, query) => {
      if (query?.fulfilledTimeStamp) {
        acc.add(query.endpointName)
      }
      return acc
    }, new Set<string>())

    const hasPendingQueries = allApiQueries.some((query) => {
      if (query?.status !== 'pending') return false

      // If this is an excluded endpoint, show the loader only if it has been
      // loaded before (e.g., during pagination or search)
      if (endpointsToSkipGlobalLoader.includes(query.endpointName)) {
        return previouslyLoadedEndpointsSet.has(query.endpointName)
      }

      // For all other pending queries, show the loader immediately
      return true
    })

    if (hasPendingQueries) {
      return true
    }

    return allApiMutations.some((mutation) => mutation?.status === 'pending')
  })
}
