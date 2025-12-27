import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import type {EquippedCosmeticItem} from "@/model/equippedCosmeticItem.ts";


export async function getCosmetics() {
    const {data} = await axios.get<CosmeticItem[]>(
        `/api/cosmetics`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}

export async function postCosmeticPurchase(cosmeticId: string) {
    const { data } = await axios.post(
        `/api/cosmetics/${cosmeticId}/purchase`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`,
            },
        }
    );
    return data;
}

export async function getUserCosmetics() {
    const {data} = await axios.get<CosmeticItem[]>(
        `/api/cosmetics/user`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`,
            }
        }
    )
    return data;
}

export async function patchEquipCosmetic(cosmeticId: string) {
    const {data} = await axios.patch(
        `/api/cosmetics/${cosmeticId}/equip`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`,
            }
        }
    )
    return data;
}

export async function patchUnequipCosmetic(cosmeticId: string) {
    const {data} = await axios.patch(
        `/api/cosmetics/${cosmeticId}/unequip`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`,
            }
        }
    )
    return data;
}

export async function getEquippedCosmetic(userId: string) {
    const {data} = await axios.get<EquippedCosmeticItem[]>(
        `/api/cosmetics/users/${userId}/equipped`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`,
            }
        }
    )
    return data;
}