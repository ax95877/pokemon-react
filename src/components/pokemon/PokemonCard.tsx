import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import gsap from "gsap";


interface PokemonCardProps {
    id: number;
    name: string;
    types?: String[];
    index: number;
}

export function PokemonCard({ id, name, types = [], index = 0 }: PokemonCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    // Card Entrance animation by index
    useEffect(() => {
        const card = cardRef.current;
        if (card) {
            gsap.set(card, { y: 50, opacity: 0, scale: 0.92 });
            gsap.to(card,
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 0.7,
                    delay: (index % 20) * 0.04,
                    ease: "power3.out"
                });
        }
    }, [index])

    return (

        <div ref={cardRef} key={id} className="group relative  flex flex-col rounded-2xl bg-[#16161d] overflow-hidden rounded-lg bg-gray-800 shadow-lg transition-transform duration-300 ease-in-out hover:scale-105">
            {/* Card shimmer gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background: "radial-gradient(circle at 50% 0%, rgba(99,241,0.15) 0%, transparent 70%)",
                }}
            ></div>

            {/* Sprite */}
            <div className="flex justify-center">
                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
                    alt={name}
                    width={300}
                    height={300}
                />
            </div>
            {/*Info*/}
            <div className="flex flex-col items-center gap-2">
                <h2>{name}</h2>
            </div>


        </div>


    );
}