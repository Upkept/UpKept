# Simple dev/prod Dockerfile for API
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm i --production=false

FROM deps AS build
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY package*.json ./
RUN npm i --omit=dev
EXPOSE 4000
CMD ["node", "dist/main.js"]
