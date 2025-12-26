import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {useEquipCosmetics, useEquippedCosmetics, useUserCosmetics} from "@/hooks/cosmetic/useCosmetics.ts";
import {CosmeticCard} from "@/components/user/CosmeticCard.tsx";

interface UserCosmeticsOverviewProps {
    userId: string;
}

export function UserCosmeticsOverview({ userId }: UserCosmeticsOverviewProps) {
    const { data, isLoading, isError } = useUserCosmetics();
    const { mutate: equip, isPending } = useEquipCosmetics();
    const { data: equippedCosmetics } = useEquippedCosmetics(userId);

    if (isLoading) return <p className="text-center p-4">Loading cosmetics...</p>;
    if (isError || !data) return <p className="text-center p-4 text-red-500">Failed to load cosmetics.</p>;

    const isEquipped = (item: CosmeticItem) => {
        return equippedCosmetics?.some(e => e.id === item.id);
    };

    const sortById = (a: CosmeticItem, b: CosmeticItem) => a.id.localeCompare(b.id);

    const icons = data.filter(item => item.type === "ICON").sort(sortById);
    const frames = data.filter(item => item.type === "FRAME").sort(sortById);
    const backgrounds = data.filter(item => item.type === "BACKGROUND").sort(sortById);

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
                            isEquipped={isEquipped(item)}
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