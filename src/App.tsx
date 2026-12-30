
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout/Layout'
import HomeFetch from './Features/Pages/HomeFetch'
import HomeReact from './Features/Pages/HomeReact'


function App() {
  return (
    <BrowserRouter basename="/pokimone">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="homefetch" element={<HomeFetch />} />
          <Route path="homereact" element={<HomeReact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
