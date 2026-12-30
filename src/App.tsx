import './App.css'

import Home from './Pages/Home/Home'
import Home1 from './Pages/Home/Home1'
import HomeFetch from './Features/Pages/HomeFetch';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './Layout/Layout';

function App() {
  return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>

                    <Route path="homefetch" element={<Home />} />

                    <Route path="homereact" element={<Home1 />} />

                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
