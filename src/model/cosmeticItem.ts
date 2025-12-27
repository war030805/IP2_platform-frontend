export interface CosmeticStyle {
    primaryColor: string | null;
    secondaryColor: string | null;
    imageUrl: string | null;
}

export interface CosmeticItem {
    id: string;
    name: string;
    description: string;
    price: number;
    type: 'ICON' | 'BACKGROUND' | 'FRAME';
    rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
    style: CosmeticStyle | null;
}