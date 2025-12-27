import type {CosmeticItem} from "@/model/cosmeticItem.ts";

interface Props {
    item: CosmeticItem;
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmPurchaseModal({ item, isOpen, onConfirm, onCancel }: Props) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-900 p-6 rounded-xl shadow-lg max-w-sm w-full">
                <h3 className="text-xl font-bold mb-4">Confirm Purchase</h3>
                <p className="mb-4">
                    Are you sure you want to purchase <strong>{item.name}</strong> for {item.price} points?
                </p>
                <div className="flex justify-end gap-4">
                    <button onClick={onCancel} className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600">
                        Cancel
                    </button>
                    <button onClick={onConfirm} className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-500 text-white">
                        Yes, Purchase
                    </button>
                </div>
            </div>
        </div>
    );
}