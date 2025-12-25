import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {CosmeticItem} from "@/model/cosmeticItem.ts";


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
    console.log("Purchasing ID:", cosmeticId)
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