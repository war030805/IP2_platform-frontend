import {useState} from "react";
import {useCosmetics, usePurchaseCosmetic, useUserCosmetics} from "@/hooks/cosmetic/useCosmetics.ts";
import CosmeticItemCard from "@/components/cosmetic/CosmeticItemCard.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import ConfirmPurchaseModal from "@/components/cosmetic/ConfirmPurchaseModal.tsx";

type TabType = 'ALL' | 'BACKGROUND' | 'FRAME' | 'ICON';

export default function CustomizationShop() {
    const {userId} = useAuth()
    const { user } = useUser(userId!);
    const [tab, setTab] = useState<TabType>('ALL');
    const [selectedItem, setSelectedItem] = useState<CosmeticItem | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { isLoading, isError, data: cosmetics } = useCosmetics();
    const purchaseMutation  = usePurchaseCosmetic()
    const { isLoading: isLoadingUserCosmetics, data: ownedCosmetics } = useUserCosmetics();


    if (isLoading || isLoadingUserCosmetics) return <p>Loading cosmetics...</p>;
    if (isError || !cosmetics || purchaseMutation.isError) return <p>Failed to load cosmetics.</p>;

    const filtered = cosmetics.filter(item => tab === 'ALL' || item.type === tab);

    const isOwned = (item: CosmeticItem) =>
        !!ownedCosmetics?.some(owned => owned.id === item.id);

    console.log(ownedCosmetics);

    const handlePurchaseClick = (item: CosmeticItem) => {
        setSelectedItem(item);
        setIsModalOpen(true);
    };

    const confirmPurchase = () => {
        if (!selectedItem) return;
        purchaseMutation.mutate(selectedItem.id, {
            onSettled: () => {
                setIsModalOpen(false);
                setSelectedItem(null);
            }
        });
    };

    const cancelPurchase = () => {
        setIsModalOpen(false);
        setSelectedItem(null);
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Customization Shop</h2>
            <p className="text-gray-400 mb-6">Personalize your profile with unique items</p>

            <div className="bg-purple-800 p-4 rounded mb-6 flex justify-between items-center">
                <span>Your Balance</span>
                <span className="font-bold">{user?.totalPoints} Points</span>
            </div>

            <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
                {(['ALL', 'BACKGROUND', 'FRAME', 'ICON'] as TabType[]).map(t => (
                    <button
                        key={t}
                        className={`px-4 py-2 rounded transition-colors ${
                            tab === t
                                ? 'bg-white text-gray-900 shadow-lg'
                                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                        onClick={() => setTab(t)}
                    >
                        {t === 'ALL' ? 'Alles' : t.charAt(0) + t.slice(1).toLowerCase() + 's'}
                    </button>
                ))}
            </div>

            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filtered.map(item => (
                        <CosmeticItemCard
                            key={item.id}
                            item={item}
                            onPurchase={() => handlePurchaseClick(item)}
                            disabled={purchaseMutation.isPending}
                            isOwned={isOwned(item)}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 italic">No item found in this category.</p>
            )}
            {selectedItem && (
                <ConfirmPurchaseModal
                    item={selectedItem}
                    isOpen={isModalOpen}
                    onConfirm={confirmPurchase}
                    onCancel={cancelPurchase}
                />
            )}
        </div>
    );
}