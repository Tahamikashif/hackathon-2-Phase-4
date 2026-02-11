FROM node:24-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy all source files
COPY . .

# Build the Next.js app
RUN npm run build

# Expose the port Next.js listens on
EXPOSE 3000

# Start the Next.js production server
CMD ["npm", "start"]
