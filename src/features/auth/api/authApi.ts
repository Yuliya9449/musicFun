import { baseApi } from '@/app/api/baseApi'
import type { LoginArgs, LoginResponse, MeResponse } from './authApi.types'
import { AUTH_KEYS } from '@/common/constants'

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<MeResponse, void>({
      query: () => '/auth/me',
      providesTags: ['Auth'],
    }),
    login: build.mutation<LoginResponse, LoginArgs>({
      query: (body) => ({
        url: `/auth/login`,
        method: 'post',
        body: { ...body, accessTokenTTL: '30m' },
      }),
      onQueryStarted: async (_args, { dispatch, queryFulfilled }) => {
        const { data } = await queryFulfilled
        const { accessToken, refreshToken } = data
        localStorage.setItem(AUTH_KEYS.accessToken, accessToken)
        localStorage.setItem(AUTH_KEYS.refreshToken, refreshToken)
        dispatch(authApi.util.invalidateTags(['Auth']))
      },
    }),
    logout: build.mutation<void, void>({
      query: () => {
        const refreshToken = localStorage.getItem(AUTH_KEYS.refreshToken)
        return {
          url: `/auth/logout`,
          method: 'post',
          body: { refreshToken },
        }
      },
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        await queryFulfilled
        localStorage.removeItem(AUTH_KEYS.accessToken)
        localStorage.removeItem(AUTH_KEYS.refreshToken)
        dispatch(baseApi.util.resetApiState())
      },
    }),
  }),
})

export const { useGetMeQuery, useLoginMutation, useLogoutMutation } = authApi
