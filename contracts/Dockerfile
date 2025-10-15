# Use a Node.js base image for Hardhat
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the default Hardhat network port
EXPOSE 8545

# Command to run Hardhat node (for local development)
CMD ["npx", "hardhat", "node"]

