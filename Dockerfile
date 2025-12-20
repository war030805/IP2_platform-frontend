FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine

# Kopieer de gebouwde app
COPY --from=build /app/dist /usr/share/nginx/html

# Kopieer nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Kopieer het substitutie script
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

EXPOSE 80

# Gebruik het script als entrypoint
ENTRYPOINT ["/docker-entrypoint.sh"]