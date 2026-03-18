# Use Node.js LTS version as the base image
FROM node:20-slim

# Create and change to the app directory
WORKDIR /usr/src/app

# Copy application dependency manifests to the container image.
# A wildcard is used to ensure both package.json AND package-lock.json are copied.
# Copying this separately prevents re-running npm install on every code change.
COPY package*.json ./

# Install production dependencies.
# Using npm ci is faster and more reliable than npm install.
# Added --loglevel verbose to show what npm is doing during installation.
RUN npm ci --only=production --loglevel verbose

# Copy local code to the container image.
COPY . .

# Ensure the app runs on the specified port
ENV PORT=8080

# Expose the port the app runs on
EXPOSE 8080

# Run the web service on container startup.
CMD [ "node", "server.js" ]
