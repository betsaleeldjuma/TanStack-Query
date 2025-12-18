import Deduplication from './components/Deduplication'
import RefetchInterval from './components/RefetchInterval'
import StaleTime from './components/StaleTime'
import TanstackQuery from './components/TanstackQuery'

const App = () => {
  return (
    <div>
      {/* <TanstackQuery /> */}
      {/* <Deduplication />
      <Deduplication /> */}
      {/* <StaleTime /> */}
      <RefetchInterval />
    </div>
  )
}

export default App