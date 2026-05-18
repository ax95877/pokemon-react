import { useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { fetchPokemonList, getPokemonIdFromUrl } from "../api/pokemonapi";
import { useEffect, useRef } from "react";
import { FloatingText } from "../components/ui/FloatingText";
import { Icon } from "@iconify/react";
import { PokemonCard } from "../components/pokemon/PokemonCard";

export const Route = createFileRoute("/")({
    component: IndexPage,
});

function IndexPage() {
    const heroRef = useRef<HTMLDivElement>(null);
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        error,
        isLoading,
        isError,
    } = useInfiniteQuery({
        queryKey: ["pokemon-list"],
        //Page parameter which is the offset - how many items to skip
        queryFn: ({ pageParam }) => fetchPokemonList(20, pageParam as number),
        initialPageParam: 0,
        //get next page param which is the offset of the next page and use it as the pageParam for the next query
        getNextPageParam: (lastPage) => {
            //interface PokemonListResponse {
            //    next: string | null;
            // ...
            //}
            //lastPage?.next is "https://pokeapi.co/api/v2/pokemon?limit=20&offset=20"
            //lastPage?.next?.split("?") is ["https://pokeapi.co/api/v2/pokemon", "limit=20&offset=20"]
            //lastPage?.next?.split("?")[1] is "limit=20&offset=20"
            //lastPage?.next?.split("?")[1]?.split("&") is ["limit=20", "offset=20"]
            //lastPage?.next?.split("?")[1]?.split("&")[1] is "offset=20"
            //lastPage?.next?.split("?")[1]?.split("&")[1]?.split("=") is ["offset", "20"]
            //lastPage?.next?.split("?")[1]?.split("&")[1]?.split("=")[1] is "20"
            //parseInt(lastPage?.next?.split("?")[1]?.split("&")[1]?.split("=")[1]) is 20
            if (lastPage.next) {
                const url = lastPage.next;
                const urlParams = new URLSearchParams(url.split("?")[1]);
                return parseInt(urlParams.get("offset") || "0");
            }
            return undefined;
        }

    });

    //Intersection observer
    const observer = new IntersectionObserver((entries) => {
        const target = entries[0];
        if (target.isIntersecting && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, {
        rootMargin: "200px",
    });

    const sentinelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (sentinel) {
            observer.observe(sentinel);
        }
        return () => {
            if (sentinel) {
                observer.unobserve(sentinel);
            }
        };
    }, [sentinelRef, hasNextPage, isFetchingNextPage]);

    const pokemonList = data?.pages.flatMap((page) => page.results) || [];

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError) {
        return <div>Error: {error.message}</div>;
    }
    const totalPokemon = data?.pages[0].count || 0;
    return (
        <main className="mx-auto max-w-7xl px-4 py-24">
            {/*Hero section*/}
            <div ref={heroRef} className="text-center py-16">
                {/*Total pokemon count*/}
                <div className="mb-4 inline-flex items-center gap-2 justify-center rounded-full border border-indigo-500/20 bg-accent-subtle px-4 py-2 shadow-sm text-indigo-400">
                    <Icon
                        icon="mdi:pokeball"
                        width={20}
                    />
                    <span>{totalPokemon} pokemons</span>
                </div>


                {/*Add floating text*/}
                <FloatingText
                    text="Explore every pokemon"
                    className="mb-4 text-5xl font-black text-white  md:text-6xl lg:text-7xl xl:text-8xl font-black text-white opacity-20"
                    as="h1"
                    stagger={0.02}
                    delay={0.5}
                />
                <FloatingText
                    text="Search,collect favorites, and dive deep"
                    className="mx-auto max-w-lg text-base text-white/50"
                    as="p"
                    stagger={0.02}
                    delay={0.5}
                />

            </div>
            {/*Display pokemon list*/}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 w-full">
                {pokemonList.map((p, i) => {
                    const id = getPokemonIdFromUrl(p.url);
                    return (
                        <PokemonCard key={p.name} id={id} name={p.name} index={i} />
                    )
                })}
            </div>
            {/*Infinity scrolling sentinel*/}
            <div ref={sentinelRef} className="mt-14 flex flex-col items-center gap-3 justify-center py-4">
                {isLoading && "Loading..."}
            </div>
        </main>
    );
}