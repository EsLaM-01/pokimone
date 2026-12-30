
import { useEffect, useState } from 'react';
import NavBar from '../../Component/NaveBar/NavBar'
import { getPokimons } from './Home/Api/PokimonsApi';

export default function HomeFetch() {
    const [pokimon, setpokimon] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [offset, setOffset] = useState(0)
    const limit = 6;
    const handleNext = () => {
        setOffset((prevOffset) => prevOffset + limit);
    };
    const handlePreve = () => {
        setOffset((prevOffset) => prevOffset - limit);
    };

    // useEffect(() => {
    //     async function getPocimons() {
    //         try {
    //             const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=6&offset=${offset}`)
    //             // setpokimon(response.data.results)
    //             // console.log(response.data.results);
    //             const pokemonDetails = await Promise.allSettled(
    //                 response.data.results.map(async (pokemon) => {
    //                     const res = await axios.get(pokemon.url)
    //                     return res.data
    //                 })
    //             );console.log(pokemonDetails)
    //             ; const successfulPokemons = pokemonDetails.filter(
    //                 (pokemon) => pokemon.status === 'fulfilled'
    //             );
    //             const finalPokemons = successfulPokemons.map(
    //                 (pokemon) => pokemon.value
    //             )
    //             console.log(finalPokemons)
    //             // console.log(pokemonDetails);
    //             // setpokimon(response.data.results)
    //             setpokimon(finalPokemons)
    //         } catch (err) {
    //             console.log(err);
    //         }
    //         finally {
    //             setLoading(false)
    //         }
    //     }
    //     getPocimons()
    // }, [offset])


    useEffect(() => {
        async function fetchPokimons() {
            try {
                setLoading(true);
                const finalPokemons = await getPokimons(limit, offset);
                setpokimon(finalPokemons);
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        }
        fetchPokimons();
    }, [offset]);

    return (
        <>
            {loading ? (<p>Loding ............ </p>) : (
                <div className='min-h-full bg-amber-200 container m-auto p-3'>
                    <NavBar />
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 '>
                        <div className='leftCard md:col-span-1 bg-red-500 card rounded-sm p-2 border-2 border-indigo-600'>
                            <h3>
                                leftCard
                            </h3>
                            <div className='bg-red-200 rounded-xl p-2 border-2 border-indigo-600 flex justify-between'>
                                <p>
                                    allTypes
                                </p>
                                <p>
                                    3
                                </p>
                            </div>
                        </div>
                        {/* test branch */}
                        <div className='rightCard md:col-span-3 bg-blue-500 card rounded-sm p-2 border-2 border-indigo-600 '>
                            <div className='flex gap-2'>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                                    {pokimon.map((Pokemon) => (
                                        <div
                                            className="rounded-xl border border-gray-300 p-3"
                                        >
                                            <div className="mb-2 flex justify-between">
                                                <h3 className="font-bold">{Pokemon?.name}</h3>
                                                <span className="text-sm">{Pokemon?.url}</span>
                                            </div>

                                            <div className="flex h-32 items-center justify-center rounded-xl bg-gray-100">
                                                <img
                                                    src={Pokemon?.sprites.front_default}
                                                    alt={Pokemon?.name}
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
                            </div>
                            <div className='justify-center gap-4 flex mt-5'>

                                <button onClick={handlePreve}>preve</button>
                                <button onClick={handleNext}>next</button>
                            </div>
                        </div>

                    </div>

                </div>
            )}
        </>
    )
}
