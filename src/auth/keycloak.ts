// @ts-ignore
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID
});

async function initKeycloak(){
    try {
        await keycloak.init({
            onLoad: "check-sso",
            checkLoginIframe: false
        });

    } catch (error) {
        console.error('Failed to initialize adapter:', error);
    }
}
await initKeycloak();


export default keycloak;