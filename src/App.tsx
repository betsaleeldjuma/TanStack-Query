import Deduplication from './components/Deduplication'
import FetchFromMultiplyEndpoints from './components/FetchFromMultiplyEndpoints'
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
      {/* <RefetchInterval /> */}
      <FetchFromMultiplyEndpoints />
    </div>
  )
}

export default App