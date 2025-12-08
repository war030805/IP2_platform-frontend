import keycloak from "./keycloak.ts";

export function checkIfUserIsLoggedIn(){
    return keycloak.authenticated
}


