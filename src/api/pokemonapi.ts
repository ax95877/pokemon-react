// Types
export interface PokemonListItem {
    name: string;
    url: string;
}

export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonListItem[];
}

//--Fetch Helper
export async function fetchPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch pokemon list ${response.statusText}`);
    }
    const data = await response.json();
    return data;
}

//--Get id from url
export function getPokemonIdFromUrl(url: string): number {
    //https://pokeapi.co/api/v2/pokemon/1/
    const parts = url.split("/");
    //remove last element if it's empty
    if (parts[parts.length - 1] === "") {
        parts.pop();
    }
    return parseInt(parts[parts.length - 1]);
}

