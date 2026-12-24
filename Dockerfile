# Build: same Node major version as .nvmrc
# Static output (same on every platform): build once on the build machine.
FROM --platform=$BUILDPLATFORM node:22-alpine AS builder

WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Runtime: static files only, served as the non-root nginx user (UID 101) in Kubernetes
FROM nginx:alpine

# Apply Alpine security fixes published after the base image was built.
RUN apk upgrade --no-cache

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
