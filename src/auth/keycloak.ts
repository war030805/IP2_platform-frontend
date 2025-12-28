import Keycloak from "keycloak-js";

// const keycloak = new Keycloak({
//     url: window.APP_CONFIG?.KEYCLOAK_URL || import.meta.env.VITE_KC_URL || "http://localhost:8181",
//     realm: window.APP_CONFIG?.KEYCLOAK_REALM || import.meta.env.VITE_KC_REALM || 'integratie_j3',
//     clientId: window.APP_CONFIG?.KEYCLOAK_CLIENT_ID || import.meta.env.VITE_KC_CLIENT_ID || 'frontend-client'
// });


const keycloak = new Keycloak({
    url: "http://localhost:8181",
    realm: 'integratie_j3',
    clientId: 'frontend-client'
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