
import axios from 'axios'
import NavBar from '../../Component/NaveBar/NavBar'
import logo from '../../assets/icon-logo.png'
import { useQuery } from '@tanstack/react-query';

// const options = {method: 'GET'};

// try {
//   const response = await fetch(url, options);
//   const data = await response.json();
//   console.log(data);
// } catch (error) {
//   console.error(error);
// }
const url = `https://pokeapi.co/api/v2/pokemon?limit=6&offset=6`
const url1 = 'https://pokeapi.co/api/v2/pokemon/';
function getPokimons() {
    return axios.get(url)
}
function getPokimonDetails() {
    return axios.get(url)
}
export default function Home1() {
    const {data,isLoading } = useQuery(
        {
            queryKey: ["pok"],
            queryFn: getPokimonDetails
        }
    );
    // const {data:poki ,isLoading:loade} = useQuery(
    //     {
    //         queryKey: ["pokd"],
    //         queryFn: getPokimonDetails
    //     }
    // );
    
    console.log(data?.data);
    return (
        <>
       {
        isLoading ? (<p> Loading ....... </p>) : (
             <div className="min-h-screen bg-slate-900 p-3">
            <div className="container mx-auto rounded-xl bg-white p-4">

                <NavBar />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

                    {/* Left Sidebar */}
                    <aside className="rounded-xl border border-gray-300 p-3 md:col-span-1">
                        <h3 className="mb-4 font-bold">Elemental Type</h3>

                        {['All Types', 'Grass', 'Fire', 'Water', 'Electric', 'Normal', 'Poison', 'Flying', 'Fairy', 'Ghost', 'Ice', 'Dragon', 'Rock', 'Dark'].map((type, index) => (
                            <div
                                key={type}
                                className={`mb-2 flex justify-between rounded-full border p-2 text-sm ${index === 0
                                    ? 'bg-red-800 text-white'
                                    : 'bg-white text-gray-800'
                                    }`}
                            >
                                <span>{type}</span>
                                <span>{index === 0 ? 12 : 1}</span>
                            </div>
                        ))}
                    </aside>

                    {/* Right Content */}
                    <main className="md:col-span-3">

                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Filter by name or #ID..."
                            className="mb-4 w-full rounded-full border border-gray-300 p-3 outline-none focus:border-red-700"
                        />

                        {/* Pokemon Cards */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                            {data?.data.results.map((boki) => (
                                <div
                                    // key={pok.id}
                                    className="rounded-xl border border-gray-300 p-3"
                                >
                                    <div className="mb-2 flex justify-between">
                                       
                                        <h3 className="font-bold">{boki.name}</h3>
                                        <span className="text-sm">#1</span>
                                    </div>

                                    <div className="flex h-32 items-center justify-center rounded-xl bg-gray-100">
                                        <img
                                            src={logo}
                                            alt="Pokemon"
                                            className="h-24 w-24 object-contain"
                                        />
                                    </div>

                                    <div className="my-2 flex gap-2">
                                        <span className="rounded-full bg-green-100 px-2 text-xs text-green-800">
                                            Grass
                                        </span>
                                        <span className="rounded-full bg-purple-100 px-2 text-xs text-purple-800">
                                            Poison
                                        </span>
                                    </div>

                                    <p className="text-sm text-gray-600">
                                        A wonderful Pokémon with special abilities.
                                    </p>
                                </div>
                            ))}

                        </div>
                    </main>

                </div>
            </div>
        </div>
        )
       }
       </>
    )
}
