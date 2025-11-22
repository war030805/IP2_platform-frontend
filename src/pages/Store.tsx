import {useGames} from "@/hooks/game/useGame.ts";
import {GameGrid} from "@/components/store/GameGrid.tsx";
import {GamePageHeader} from "@/components/store/GamePageHeader.tsx";
import {Loading} from "@/components/shared/Loading.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {NotFound} from "@/components/shared/NotFound.tsx";


export function Store() {
    const { isLoading, isError, games } = useGames();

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
            <GamePageHeader />
            <GameGrid games={games} />
        </div>
    );
}
