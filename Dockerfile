# Build stage
FROM node:24-slim AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

ARG VERSION
ARG BUILD_DATE
ARG VITE_PLAUSIBLE_DOMAIN
ARG VITE_PLAUSIBLE_URL
COPY . .
ENV VITE_APP_VERSION=$VERSION \
    VITE_BUILD_DATE=$BUILD_DATE \
    VITE_PLAUSIBLE_DOMAIN=$VITE_PLAUSIBLE_DOMAIN \
    VITE_PLAUSIBLE_URL=$VITE_PLAUSIBLE_URL
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
