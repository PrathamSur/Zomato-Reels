import { useState } from 'react'
import Approutes from './routes/AppRoutes.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Approutes />
    </div>
     
  )
}

export default App
