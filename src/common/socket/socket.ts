import { io, type Socket } from 'socket.io-client'
import { type SOCKET_EVENTS } from '@/common/enums'

type SocketEvent = (typeof SOCKET_EVENTS)[keyof typeof SOCKET_EVENTS]
type Callback<T> = (msg: T) => void

let socket: Socket | null = null

/**
 * Возвращает единственный экземпляр сокета (Singleton).
 * Создаёт соединение при первом вызове.
 */
export const getSocket = (): Socket => {
  if (!socket) {
    socket = io(import.meta.env.VITE_SOCKET_URL, {
      path: '/api/1.0/ws',
      transports: ['websocket'],
    })

    socket.on('connect', () => console.info('✅ Socket: Connected'))
    socket.on('disconnect', () => console.info('❌ Socket: Disconnected'))
  }
  return socket
}

/**
 * Подписывает на событие сокета.
 * Возвращает функцию отписки (cleanup).
 */
export const subscribeToEvent = <T>(event: SocketEvent, callback: Callback<T>) => {
  const s = getSocket()
  s.on(event, callback)

  return () => {
    s.off(event, callback)
  }
}

/**
 * Отправляет событие на сервер.
 */
export const emitEvent = <T>(event: SocketEvent, payload: T) => {
  const s = getSocket()
  s.emit(event, payload)
}

/**
 * Полностью разрывает соединение (использовать только при logout!).
 */
export const disconnectSocket = () => {
  socket?.disconnect()
  socket = null
}
