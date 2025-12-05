FROM node:20-alpine AS builder
WORKDIR /app

# Copy package manifests first to leverage Docker cache
COPY package.json package-lock.json* ./

# Copy the rest of the source
COPY . .

# Install deps and build
RUN npm ci --silent || npm install --silent
RUN npm run build

FROM nginx:stable-alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
