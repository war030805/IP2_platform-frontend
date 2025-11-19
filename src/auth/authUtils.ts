import keycloak from "./keycloak.ts";

export function checkIfUserIsLoggedIn(){
    return keycloak.authenticated
}

export async function checkifUserHasRole(role: string){
    return keycloak.tokenParsed?.realm_access?.roles?.includes(role);
}

