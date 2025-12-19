import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: 'https://tictactoe.team9.pefki.xyz/*',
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