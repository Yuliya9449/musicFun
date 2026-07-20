import { useEffect } from 'react'

// Компонент, срабатывающий после успешной OAuth авторизации,
// его цель - отправить код обратно в главное окно приложения и закрыть popup
export const OAuthCallback = () => {
  // Получаем текущий URL, на который нас перенаправил OAuth-провайдер
  const url = new URL(window.location.href)
  // Извлекаем параметры из URL: code (если успешно) или error (если неудачно)
  const code = url.searchParams.get('code')
  const error = url.searchParams.get('error')

  useEffect(() => {
    // Проверяем, что:
    // 1. Код или ошибка существуют
    // 2. Есть родительское окно (window.opener) - то, которое открыло этот popup
    // 3. Родительское окно ещё не закрыто
    if ((code || error) && window.opener && !window.opener.closed) {
      // Отправляем данные в родительское окно через postMessage
      // Второй параметр - конкретный origin, которому мы доверяем (а не '*' - всем подряд)
      window.opener.postMessage({ code, error }, import.meta.env.VITE_DOMAIN_ADDRESS)

      // Закрываем popup с небольшой задержкой, чтобы postMessage успел дойти до родителя ТОЛЬКО если мы успешно отправили сообщение
      setTimeout(() => {
        window.close()
      }, 100)
    }
  }, [code, error])

  if (!code && !error) {
    return <p>OAuth failed. Please try again.</p>
  }

  // todo спиннер
  return <p>Logging you in...</p>
}
