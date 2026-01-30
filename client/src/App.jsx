import './App.css'
import LeftBar from './components/leftBar/LeftBar'
import TopBar from './components/topBar/TopBar'

function App() {

  return (
    <div className='app'>
      <LeftBar />
      <div>
        <TopBar />
      </div>
    </div>
  )
}

export default App
