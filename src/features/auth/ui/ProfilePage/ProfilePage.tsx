import { useGetMeQuery } from '@/features/auth/api/authApi'

export const ProfilePage = () => {
  const { data } = useGetMeQuery()
  return (
    <div>
      <h1>{data?.login} profile page</h1>
    </div>
  )
}
