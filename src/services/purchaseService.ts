import axios from "axios";
import keycloak from "@/auth/keycloak.ts";

export async function getIsPurchaseCompleted(purchaseId: string | null) {
    const {data: isCompleted} = await axios.get<boolean>(`/api/payments/${purchaseId}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return isCompleted
}