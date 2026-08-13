FROM node:18-alpine

WORKDIR /app

# Copiar manifiestos e instalar dependencias de producción
COPY backend/package*.json ./
RUN npm install --production

# Copiar el código del backend
COPY backend/ .

EXPOSE 3000

CMD ["node", "server.js"]