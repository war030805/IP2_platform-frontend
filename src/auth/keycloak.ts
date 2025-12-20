import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: import.meta.env.VITE_KC_URL || "http://localhost:8181",
    realm: import.meta.env.VITE_KC_REALM || 'integratie_j3',
    clientId: import.meta.env.VITE_KC_CLIENT_ID || 'frontend-client'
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