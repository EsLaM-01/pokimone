
import './App.css'

import Home from './Pages/Home/Home'
import Home1 from './Pages/Home/Home1'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout/Layout'
import HomeFetch from './Features/Pages/HomeFetch'

function App() {
  return (
    <BrowserRouter basename="/pokimone">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="homefetch" element={<HomeFetch />} />
          <Route path="homereact" element={<Home1 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
