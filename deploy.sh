#!/bin/bash

echo "=========================================="
echo "🚀 Iniciando proceso de despliegue local..."
echo "=========================================="

# 1. Detener y limpiar contenedores previos
echo "🧹 Limpiando contenedores anteriores..."
docker-compose down

# 2. Reconstruir e iniciar los servicios en segundo plano (-d)
echo "🏗️  Construyendo e iniciando servicios..."
docker-compose up --build -d

# 3. Validar el estado final
echo "=========================================="
echo "✅ Estado de los contenedores:"
echo "=========================================="
docker ps