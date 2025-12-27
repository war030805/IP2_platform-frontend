export type EquippedCosmeticItem = {
    id: string;
    name: string;
    type: "ICON" | "FRAME" | "BACKGROUND";
    equipped: boolean;
    imageUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
};