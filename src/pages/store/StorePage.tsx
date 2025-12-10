import {useGames} from "@/hooks/game/useGame.ts";
import {GameGrid} from "@/components/store/GameGrid.tsx";
import {GamePageHeader} from "@/components/store/GamePageHeader.tsx";
import {Loading} from "@/components/shared/Loading.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {NotFound} from "@/components/shared/NotFound.tsx";
import {useMemo, useState} from "react";
import {Input} from "@/components/ui/input.tsx";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select.tsx";
import {GAME_GENRES} from "@/model/game.ts";
import {useSearchParams} from "react-router";
import {PurchaseOverlay} from "@/components/store/PurchaseOverlay.tsx";


export function StorePage() {
    const { isLoading, isError, games } = useGames();
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("all");
    const [sort, setSort] = useState<"none" | "asc" | "desc">("none");

    const [searchParams] = useSearchParams();

    const failed = searchParams.get("failed");

    const [closed, setClosed] = useState(false);

    const showOverlay = failed !== null && !closed;

    const success = failed == "false";

    const filteredAndSortedGames = useMemo(() => {
        if (!games) return [];

        const filtered = games.filter((g) =>
            g.name.toLowerCase().includes(search.toLowerCase()) &&
            (genre.toLowerCase() === "all" || g.genres.some((gen) => gen.toLowerCase() === genre.toLowerCase()))
        );

        const sorted = [...filtered].sort((a, b) => {
            const priceA = a.reducedPrice ?? a.price;
            const priceB = b.reducedPrice ?? b.price;

            if (sort === "asc") return priceA - priceB;
            if (sort === "desc") return priceB - priceA;
            return 0;
        });

        return sorted;
    }, [games, search, genre, sort]);

    if (isLoading) {
        return (
           <Loading name={"Loading games..."}/>
        );
    }
    if (isError) {
        return (
            <Error name={"Something went wrong while loading the store."}/>
        );
    }
    if (!games || games.length === 0) {
        return (
            <NotFound name={"No Games Found"} description={"Check back later for new releases!"} />
        );
    }



    return (
        <div className="w-full px-4">
            <div>
                {showOverlay && <PurchaseOverlay success={success} onClose={() => setClosed(true)} />}
            </div>

            <GamePageHeader />
            <div className="flex flex-col sm:flex-row gap-4 mt-4 mb-6">

                <Input
                    id="GameSearchInput"
                    placeholder="Search games..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="sm:w-1/2"
                />

                <Select onValueChange={setGenre} defaultValue="all">
                    <SelectTrigger className="sm:w-1/4">
                        <SelectValue placeholder="Filter by genre" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Genres</SelectItem>

                        {GAME_GENRES.map((g) => (
                            <SelectItem key={g} value={g}>
                                {g.charAt(0).toUpperCase() + g.slice(1)}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select onValueChange={(value) => setSort(value as "none" | "asc" | "desc")} defaultValue="none">
                    <SelectTrigger className="sm:w-1/4">
                        <SelectValue placeholder="Sort by price" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="none">Order by Price</SelectItem>
                        <SelectItem value="asc">Price: Low to High</SelectItem>
                        <SelectItem value="desc">Price: High to Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <GameGrid games={filteredAndSortedGames} />
        </div>
    );
}
