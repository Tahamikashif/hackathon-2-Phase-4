#!/bin/bash

# Deployment script for Todo Chatbot on Minikube
# This script should be run after Minikube is running and Docker images are built

set -e  # Exit on any error

echo "🚀 Starting deployment of Todo Chatbot to Minikube..."

# Check if Minikube is running
if ! minikube status &> /dev/null; then
    echo "❌ Minikube is not running. Please start Minikube first with: minikube start --driver=docker"
    exit 1
fi

echo "✅ Minikube is running"

# Check if Docker images exist
if ! docker images | grep -q "frontend"; then
    echo "❌ Frontend Docker image not found. Please build it first."
    exit 1
fi

if ! docker images | grep -q "backend"; then
    echo "❌ Backend Docker image not found. Please build it first."
    exit 1
fi

echo "✅ Docker images are available"

# Load images into Minikube
echo "📦 Loading Docker images into Minikube..."
eval $(minikube docker-env)
docker tag frontend:latest minikube/frontend:latest
docker tag backend:latest minikube/backend:latest

# Install Helm charts
echo "🚢 Installing Helm charts..."

# Install backend first
echo " Installing backend..."
helm upgrade --install todo-backend ./backend-chart \
    --set image.repository=minikube/backend \
    --set image.tag=latest \
    --wait

# Install frontend
echo " Installing frontend..."
helm upgrade --install todo-frontend ./frontend-chart \
    --set image.repository=minikube/frontend \
    --set image.tag=latest \
    --wait

# Get the frontend service NodePort
echo "🔗 Getting service information..."
FRONTEND_PORT=$(kubectl get service todo-frontend -o jsonpath='{.spec.ports[0].nodePort}')
MINIKUBE_IP=$(minikube ip)

echo "✅ Deployment completed!"
echo "🌐 Frontend is available at: http://$MINIKUBE_IP:$FRONTEND_PORT"
echo "🔧 You can access the Kubernetes dashboard with: minikube dashboard"

# Show deployment status
echo ""
echo "📈 Deployment status:"
kubectl get pods
kubectl get services