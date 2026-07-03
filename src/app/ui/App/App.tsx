import s from './App.module.css'
import { Header } from '@/common/components'
import { Routing } from '@/common/routing'
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <>
      <Header />
      <div className={s.layout}>
        <Routing />
      </div>
      <ToastContainer position={'top-center'} />
    </>
  )
}

export default App
