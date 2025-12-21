interface AppConfig {
    KEYCLOAK_URL: string;
    KEYCLOAK_REALM: string;
    KEYCLOAK_CLIENT_ID: string;
}

interface Window {
    APP_CONFIG?: AppConfig;
}