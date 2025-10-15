# Use official Node.js image
FROM node:20

# Set working directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the backend port (adjust if needed)
EXPOSE 8080

# Start the application (adjust if needed)
CMD [ "npm", "start" ]
