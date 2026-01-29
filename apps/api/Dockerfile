FROM node:20-alpine

# Root working directory
WORKDIR /app

# Copy root manifests
COPY package.json package-lock.json ./

# Copy shared packages (THIS WAS MISSING)
COPY packages ./packages

# Copy API package.json
COPY apps/api/package.json ./apps/api/package.json

# Install ALL workspace dependencies
RUN npm install

# Copy API source
COPY apps/api ./apps/api

# Move into API app
WORKDIR /app/apps/api

# Build TypeScript
RUN npm run build

EXPOSE 5001

CMD ["npm", "run", "start"]
