import axios from 'axios'
import { useQueries, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
interface PokemonDetail {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string;
    };
    types: {
        type: {
            name: string;
        };
    }[];
}
interface Pokemon {
    name: string;
    url: string;
}
interface PokemonResponse {
    results: Pokemon[];
}

export default function HomeReact() {
    const [page, setPage] = useState(1)
    const limit = 6
    const offset = (page - 1) * limit
    const urlPokimons = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
   const { data, isLoading } = useQuery({
    queryKey: ["pokimons", page],
    queryFn: async () => {
        const res = await axios.get<PokemonResponse>(urlPokimons);
        return res.data;
    }
});
    const getPokimonDetails = useQueries({
    queries: data?.results.map((pokemon) => ({
        queryKey: ['pokemon', pokemon.name],
        queryFn: async () => {
            const res = await axios.get<PokemonDetail>(pokemon.url);
            return res.data;
        },
    })) ?? []
});

    return (
        <>
            {
                isLoading ? (<p> Loading ....... </p>) : (
                    <div className="min-h-screen bg-slate-900 p-3">
                        <div className="container mx-auto rounded-xl bg-white p-4">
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
                                        {getPokimonDetails.map((boki) => {

                                            if (!boki.data) return null;

                                            return (
                                                <div
                                                    key={boki.data.id}
                                                    className="rounded-xl border border-gray-300 p-3"
                                                >
                                                    <div className="mb-2 flex justify-between">
                                                        <h3 className="font-bold">{boki.data.name}</h3>
                                                        <span className="text-sm">#{boki.data.id}</span>
                                                    </div>

                                                    <div className="flex h-32 items-center justify-center rounded-xl bg-gray-100">
                                                        <img
                                                            src={boki.data.sprites.front_default}
                                                            alt={boki.data.name}
                                                            className="h-24 w-24 object-contain"
                                                        />
                                                    </div>

                                                    <div className="my-2 flex gap-2">
                                                        <span className="rounded-full bg-green-100 px-2 text-xs text-green-800">
                                                            {boki.data.types[0].type.name}
                                                        </span>

                                                        {boki.data.types[1] && (
                                                            <span className="rounded-full bg-purple-100 px-2 text-xs text-purple-800">
                                                                {boki.data.types[1].type.name}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <p className="text-sm text-gray-600">
                                                        A wonderful Pokémon with special abilities.
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className="flex justify-center gap-3 my-5">
                                        <button
                                            onClick={() => setPage(page - 1)}
                                            disabled={page === 1}
                                            className="rounded bg-gray-700 px-4 py-2 text-white disabled:opacity-50"
                                        >
                                            Previous
                                        </button>

                                        <span className="py-2 text-purple-900">
                                            Page {page}
                                        </span>
                                        <button
                                            onClick={() => setPage(page + 1)}
                                            className="rounded bg-blue-600 px-4 py-2 text-white"
                                        >
                                            Next
                                        </button>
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
