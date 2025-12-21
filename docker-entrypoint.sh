#!/bin/sh

sed -i "s|PLACEHOLDER_KC_URL|${KEYCLOAK_URL}|g" /usr/share/nginx/html/config.js
sed -i "s|PLACEHOLDER_KC_REALM|${KEYCLOAK_REALM}|g" /usr/share/nginx/html/config.js
sed -i "s|PLACEHOLDER_KC_CLIENT_ID|${KEYCLOAK_CLIENT_ID}|g" /usr/share/nginx/html/config.js

sed -i "s|PLACEHOLDER_BACKEND|${API_BACKEND_URL}|g" /etc/nginx/conf.d/default.conf

nginx -g "daemon off;"