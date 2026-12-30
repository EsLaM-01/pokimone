import { Outlet } from 'react-router-dom'
// import NavBar from '../Component/NaveBar/NavBar'
import NavBar from './NavBar/Navbar';

export default function Layout() {
    return (
        <>
            <NavBar />
            <main className="container mx-auto p-3">
                <Outlet />
            </main>
        </>
    )
}