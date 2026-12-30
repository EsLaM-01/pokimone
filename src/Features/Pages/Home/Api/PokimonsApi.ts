import axios from "axios";
const BASE_URL = "https://pokeapi.co/api/v2";
export async function getPokimons(limit: number, offset: number) {
    const response = await axios.get(
        `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
    );
    const pokemonDetails = await Promise.allSettled(
        response.data.results.map(async (pokemon: { url: string }) => {
            const res = await axios.get(pokemon.url);
            return res.data;
        })
    );
    const successfulPokemons = pokemonDetails.filter(
        (pokemon) => pokemon.status === "fulfilled"
    );
    const finalPokemons = successfulPokemons.map(
        (pokemon) => pokemon.value
    );
    return finalPokemons;
}
