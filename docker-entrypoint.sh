#!/bin/sh

cat > /usr/share/nginx/html/config.js <<EOF
window.APP_CONFIG = {
    KEYCLOAK_URL: "${KEYCLOAK_URL}",
    KEYCLOAK_REALM: "${KEYCLOAK_REALM}",
    KEYCLOAK_CLIENT_ID: "${KEYCLOAK_CLIENT_ID}"
};
EOF

sed -i "s|PLACEHOLDER_BACKEND|${API_BACKEND_URL}|g" /etc/nginx/conf.d/default.conf

nginx -g "daemon off;"