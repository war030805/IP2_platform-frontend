import axios from "axios";
import keycloak from "@/auth/keycloak.ts";

export interface PaymentResponse {
    id: string;
    url: string;
}

export async function completePurchase(gameIds: string[]): Promise<PaymentResponse> {
    const { data } = await axios.post<PaymentResponse>(
        "/api/payments/create-checkout-session",
        gameIds,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`,
                "Content-Type": "application/json",
            },
        }
    );
    return data;
}