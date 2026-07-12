FROM node:20-bookworm

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        libnss3 \
        libatk-bridge2.0-0 \
        libgtk-3-0 \
        libxss1 \
        libasound2 \
        libdbus-1-3 \
        libgbm1 \
        libxshmfence1 \
        libatspi2.0-0 \
        libdrm2 \
        libxkbcommon0 \
        libxcb-dri3-0 \
        libxcomposite1 \
        libxrandr2 \
        libxdamage1 \
        libxfixes3 \
        libx11-xcb1 \
        wget \
        ca-certificates \
        fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace
COPY package*.json ./
RUN npm install
COPY . .
RUN npx playwright install --with-deps chromium

ENV CI=true
