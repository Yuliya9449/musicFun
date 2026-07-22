export const CurrentUserReaction = {
  Like: 1,
  Dislike: -1,
  None: 0,
} as const

export type CurrentUserReaction = (typeof CurrentUserReaction)[keyof typeof CurrentUserReaction]

export const RoutePath = {
  Main: '/',
  Playlists: '/playlists',
  Tracks: '/tracks',
  Profile: '/profile',
  OAuthRedirect: '/oauth/callback',
  NotFound: '*',
} as const

export type RoutePath = (typeof RoutePath)[keyof typeof RoutePath]
