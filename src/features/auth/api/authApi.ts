import { baseApi } from '@/app/api/baseApi'
import type { LoginArgs } from './authApi.types'
import { AUTH_KEYS } from '@/common/constants'
import { withZodValidator } from '@/common/utils'
import { loginResponseSchema, meResponseSchema } from '@/features/auth/model/auth.schemas'

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query({
      query: () => '/auth/me',
      ...withZodValidator(meResponseSchema),
      // skipSchemaValidation: import.meta.env.PROD,
      providesTags: ['Auth'],
    }),
    login: build.mutation({
      query: (body: LoginArgs) => ({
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
      ...withZodValidator(loginResponseSchema),
      // skipSchemaValidation: import.meta.env.PROD,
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
