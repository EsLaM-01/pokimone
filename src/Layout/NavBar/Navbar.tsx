import { Link } from 'react-router-dom'
import logo from '../../assets/icon-logo.png'

export default function NavBar() {
    return (
        <div className='navbar w-full border-b border-blue-400 p-3'>
            <div className="flex items-center justify-between">

                <div className="logo flex items-center gap-1">
                    <div className="icon w-8">
                        <img src={logo} alt="Logo" />
                    </div>

                    <div className="title">
                        <h2 className="text-gray-500 text-2xl">Pokémon</h2>
                        <p className='text-sm'>Pokémon are the creatures</p>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="flex gap-4">
                    <Link to="/homefetch">Home Fetch</Link>
                    <Link to="/homereact">Home React</Link>
                </div>

            </div>
        </div>
    )
}