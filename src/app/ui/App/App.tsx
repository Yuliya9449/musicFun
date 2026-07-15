import styles from './App.module.css'
import { Header, LinearProgress } from '@/common/components'
import { Routing } from '@/common/routing'
import { ToastContainer } from 'react-toastify'
import { useGlobalLoading } from '@/common/hooks'

function App() {
  const hasLoading = useGlobalLoading()

  return (
    <div className={styles.app}>
      <Header />
      <LinearProgress isShowProgress={hasLoading} />
      <div className={styles.layout}>
        <Routing />
      </div>
      <ToastContainer position={'top-center'} />
    </div>
  )
}

export default App
