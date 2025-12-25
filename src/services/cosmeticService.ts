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