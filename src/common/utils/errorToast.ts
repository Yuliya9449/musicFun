import { toast } from 'react-toastify'

export const errorToast = ({ message, error }: { message: string; error?: unknown }) => {
  toast(message, { type: 'error', theme: 'colored' })

  if (error && import.meta.env.MODE !== 'production') {
    // в режиме production не показывать
    console.error(`${message}\n`, error)
  }
}
