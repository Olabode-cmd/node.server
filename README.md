# RiderApp Webserver

## 📦 Installation (Development)

```bash
npm install
```

---

## ⚙️ Environment Setup

1. Copy `.env.sample` to `.env`:

   ```bash
   cp .env.sample .env
   ```
2. Fill in the required environment variables in `.env`.

---

## 🔑 Generate JWT Secrets

Use OpenSSL to generate secure keys for `ACCESS_TOKEN_SECRET` and `REFRESH_TOKEN_SECRET`:

```bash
openssl rand -base64 32
```

Paste the generated values into your `.env` file.

---

## 🗔️ Connect to the Database

Run the database connection script:

```bash
npm run database
```

---

## 🚀 Start the Development Server

```bash
npm run server
```

---

## 📁 Project Scripts

| Command            | Description                                          |
| ------------------ | ---------------------------------------------------- |
| `npm run database` | Test/initialize database connection                  |
| `npm run server`   | Start the server (development mode with auto-reload) |

---

## 🏭 Production Setup

### 1. Prepare Production Dockerfile

Ensure your `Dockerfile` runs Node directly (not nodemon) and installs only production dependencies:

```dockerfile
FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

ENV NODE_ENV=production

CMD ["node", "src/main.js"]
```

Build the image:

```bash
docker-compose build
```

---

### 2. Configure Nginx Reverse Proxy

In `nginx.conf`, point to the `app` service:

```nginx
location / {
    proxy_pass http://app:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
}
```

Place valid SSL certificates in `./certs` (use Let's Encrypt or another CA).

---

### 3. Create `docker-compose.yml`

```yaml
version: '3.8'

services:
  app:
    build: .
    container_name: riderapp_node
    expose:
      - "3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    container_name: riderapp_nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
      - ./certs:/etc/nginx/certs
    depends_on:
      - app
    restart: unless-stopped
```

---

### 4. Start in Production

```bash
docker-compose up -d
```

This will:

* Run your Node API in production mode.
* Serve traffic via Nginx (HTTP + HTTPS).
* Restart containers automatically if they crash.

---

### 5. Optional Hardening

* Enable **gzip** or **Brotli compression** in Nginx.
* Add a **Content Security Policy (CSP)** header.
* Set up centralized logging (ELK, CloudWatch, etc.).
* Use Docker secrets or environment injection for `.env` values.

---

### 6. Updating in Production

When deploying a new version:

```bash
docker-compose down
docker-compose pull  # if using a registry
docker-compose build # if building locally
docker-compose up -d
```
