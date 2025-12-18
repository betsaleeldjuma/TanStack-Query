import Deduplication from './components/Deduplication'
import FetchFromMultiplyEndpoints from './components/FetchFromMultiplyEndpoints'
import MutatingData from './components/MutatingData'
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
      {/* <FetchFromMultiplyEndpoints /> */}
      <MutatingData />
    </div>
  )
}

export default App