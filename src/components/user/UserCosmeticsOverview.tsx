import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {useEquipCosmetics, useUserCosmetics} from "@/hooks/cosmetic/useCosmetics.ts";
import {CosmeticCard} from "@/components/user/CosmeticCard.tsx";

export function UserCosmeticsOverview() {
    const { data, isLoading, isError } = useUserCosmetics();
    const { mutate: equip, isPending } = useEquipCosmetics();

    if (isLoading) return <p className="text-center p-4">Loading cosmetics...</p>;
    if (isError || !data) return <p className="text-center p-4 text-red-500">Failed to load cosmetics.</p>;

    const icons = data.filter(item => item.type === "ICON");
    const frames = data.filter(item => item.type === "FRAME");
    const backgrounds = data.filter(item => item.type === "BACKGROUND");

    const renderSection = (title: string, items: CosmeticItem[]) => (
        <div className="mb-8">
            <h3 className="font-bold text-lg mb-3 border-b pb-1">{title}</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {items.length > 0 ? (
                    items.map(item => (
                        <CosmeticCard
                            key={item.id}
                            item={item}
                            onEquip={() => equip(item.id)}
                            disabled={isPending}
                        />
                    ))
                ) : (
                    <p className="text-gray-500 italic text-sm">No {title.toLowerCase()} owned.</p>
                )}
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto p-4">
            {renderSection("Icons", icons)}
            {renderSection("Frames", frames)}
            {renderSection("Backgrounds", backgrounds)}
        </div>
    );
}