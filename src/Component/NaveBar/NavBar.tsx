import logo from '../../assets/icon-logo.png'
export default function NavBar() {
    return (
        <div className='navbar w-100 bg-gray-900 border-b-blue-400'>
            <div className="logo flex items-center gap-1 ">
                <div className="icon w-8">
                    <img src={logo} alt="Logo" />
                </div>
                <div className="tittle">
                    <h2 className="text-gray-500 text-2xl">Pokémon</h2>
                    <p className='text-sm'>Pokémon are the creatures</p>
                </div>
            </div>
        </div>
    )
}
