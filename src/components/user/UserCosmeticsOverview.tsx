import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {
    useEquipCosmetics,
    useEquippedCosmetics,
    useUnequipCosmetics,
    useUserCosmetics
} from "@/hooks/cosmetic/useCosmetics.ts";
import {CosmeticCard} from "@/components/user/CosmeticCard.tsx";
import {DefaultCosmeticCard} from "@/components/user/DefaultCosmeticCard.tsx";

interface UserCosmeticsOverviewProps {
    userId: string;
}

export function UserCosmeticsOverview({ userId }: UserCosmeticsOverviewProps) {
    const { data, isLoading, isError } = useUserCosmetics();
        const { mutate: equip, isPending } = useEquipCosmetics();
    const { data: equippedCosmetics } = useEquippedCosmetics(userId);
    const { mutate: unequip, isPending: isUnequipPending } = useUnequipCosmetics();

    if (isLoading) return <p className="text-center p-4">Loading cosmetics...</p>;
    if (isError || !data) return <p className="text-center p-4 text-red-500">Failed to load cosmetics.</p>;

    const isEquipped = (item: CosmeticItem) => {
        return equippedCosmetics?.some(e => e.id === item.id);
    };

    const sortById = (a: CosmeticItem, b: CosmeticItem) => a.id.localeCompare(b.id);

    const icons = data.filter(item => item.type === "ICON").sort(sortById);
    const frames = data.filter(item => item.type === "FRAME").sort(sortById);
    const backgrounds = data.filter(item => item.type === "BACKGROUND").sort(sortById);

    const hasEquippedOfType = (type: CosmeticItem["type"]) => {
        return equippedCosmetics?.some(e => e.type === type && e.equipped);
    };

    const renderSection = (title: string, type: CosmeticItem["type"], items: CosmeticItem[]) => {
        const nothingEquipped = !hasEquippedOfType(type);

        return (
            <div className="mb-8">
                <h3 className="font-bold text-lg mb-3 border-b pb-1">{title}</h3>

                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    <div className="p-2">
                    <DefaultCosmeticCard
                        label={title.slice(0, -1)} // Icons → Icon
                        isEquipped={nothingEquipped}
                        disabled={isPending || isUnequipPending}
                        onUnequip={() => {
                            const equippedItem = equippedCosmetics?.find(e => e.type === type);
                            if (equippedItem) {
                                unequip(equippedItem.id);
                            }
                        }}
                    />
                    </div>

                    {items.map(item => (
                        <div className="p-2">
                        <CosmeticCard
                            key={item.id}
                            item={item}
                            onEquip={() => equip(item.id)}
                            disabled={isPending}
                            isEquipped={isEquipped(item)}
                        />
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-4xl mx-auto p-4">
            {renderSection("Icons", "ICON", icons)}
            {renderSection("Frames", "FRAME", frames)}
            {renderSection("Backgrounds", "BACKGROUND", backgrounds)}
        </div>
    );
}