import { useLoginMutation } from '@/features/auth/api/authApi'
import { RoutePath } from '@/common/constants'
import { useEffect, useRef, useState } from 'react'
import { errorToast } from '@/common/utils'

export const OAuthLogin = () => {
  const [login] = useLoginMutation()
  // const [rememberMe, setRememberMe] = useState(false)
  // Флаг для защиты от множественных кликов
  const [isProcessing, setIsProcessing] = useState(false)
  // Храним ссылку на функцию-слушатель сообщений, чтобы потом её отключить
  const listenerRef = useRef<((e: MessageEvent) => void) | null>(null)
  // Храним ID таймера, чтобы отменить его при необходимости
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    // Cleanup при размонтировании компонента
    return () => {
      if (listenerRef.current) {
        window.removeEventListener('message', listenerRef.current)
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const cleanupOAuth = () => {
    if (listenerRef.current) {
      window.removeEventListener('message', listenerRef.current)
      listenerRef.current = null
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    // Сбрасываем состояние обработки
    setIsProcessing(false)
  }

  const startOAuthFlow = () => {
    // Блокируем повторные клики
    if (isProcessing) return
    setIsProcessing(true)
    // Формируем URL, на который OAuth-провайдер должен будет вернуть пользователя с кодом авторизации
    const redirectUri = `${import.meta.env.VITE_DOMAIN_ADDRESS}${RoutePath.OAuthRedirect}`
    // Формируем URL бэкенда, который начнёт OAuth-процесс (перенаправит на Google/GitHub/etc.)
    const url = `${import.meta.env.VITE_BASE_URL}/auth/oauth-redirect?callbackUrl=${redirectUri}`
    // Открываем popup-окно для OAuth-авторизации
    const popup = window.open(url, 'oauthPopup', 'width=500,height=600')

    // Проверяем, не заблокировал ли браузер popup (adblock или настройки)
    if (!popup || popup.closed) {
      errorToast({ message: 'Браузер заблокировал всплывающее окно. Разрешите popup для этого сайта.' })
      cleanupOAuth()
      return
    }

    // Функция, которая будет принимать сообщения от popup-окна
    const handleOAuthMessage = (event: MessageEvent) => {
      // Защита от CSRF: принимаем сообщения только от нашего домена
      // (чтобы злоумышленник не мог отправить фейковый код с другого сайта)
      if (event.origin !== import.meta.env.VITE_DOMAIN_ADDRESS) return

      const { code, error } = event.data

      // Если OAuth завершился ошибкой (пользователь отменил, нет доступа и т.д.)
      if (error) {
        errorToast({ message: `OAuth error`, error })
        // Отписываемся от слушателя - он больше не нужен
        cleanupOAuth()
        return
      }
      // Если кода нет (какое-то странное сообщение) - игнорируем
      if (!code) return

      // Закрываем popup
      if (popup && !popup.closed) {
        popup.close()
      }

      // Успех: очищаем слушатели и отправляем код
      cleanupOAuth()
      login({ code, redirectUri, rememberMe: false })
    }

    // Сохраняем ссылку на слушатель в ref, чтобы cleanup в useEffect мог его удалить
    listenerRef.current = handleOAuthMessage
    window.addEventListener('message', handleOAuthMessage)

    timeoutRef.current = setTimeout(
      () => {
        // Если пользователь не завершил OAuth за 5 минут
        cleanupOAuth()
        // Опционально: можно показать тост, что время вышло
      },
      5 * 60 * 1000,
    )
  }

  return (
    <button type="button" onClick={startOAuthFlow} disabled={isProcessing}>
      {isProcessing ? 'Opening...' : 'Login'}
    </button>
  )

  // return (
  //   <button type={'button'} onClick={loginHandler}>
  //     login
  //   </button>
  // )
}
