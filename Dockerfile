FROM node:22.12.0-slim AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Vite embeds this value into the browser bundle during the build.
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}
RUN test -n "$VITE_API_URL"
RUN npm run build

FROM node:22.12.0-slim AS runtime

WORKDIR /app
ENV NODE_ENV=production

RUN npm install --global serve@14.2.4 \
    && useradd --system --uid 1001 --no-create-home appuser

COPY --from=build --chown=appuser:appuser /app/dist ./dist

USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=15s \
  CMD node -e "require('http').get('http://localhost:3000/', r => process.exit(r.statusCode < 500 ? 0 : 1)).on('error', () => process.exit(1))"

CMD ["serve", "-s", "dist", "-l", "3000"]
