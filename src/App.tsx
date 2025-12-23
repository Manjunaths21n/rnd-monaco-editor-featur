
import { Provider } from 'react-redux'
import { EditorRenderer } from './components'
import {AppStore} from './store'
function App() {

  return (
    <Provider store={AppStore}>

    <div style={{ height: '100vh', width: '100vw', justifyItems:'center'}}>
      <EditorRenderer />
    </div>
    </Provider>
  )
}

export default App
