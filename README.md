# Cloud Native Todo Chatbot - Local Kubernetes Deployment

This project deploys the Todo Chatbot application on a local Kubernetes cluster using Minikube and Helm charts, with full AI-assisted operations.

## Prerequisites

- Docker
- Minikube
- kubectl
- Helm
- Gordon (Docker AI Agent)

## Deployment Steps

### 1. Start Minikube

```bash
minikube start --driver=docker
```

### 2. Build Docker Images

First, ensure you're in the project root directory:

```bash
# Build backend image
cd backend
docker build -t backend:latest .
cd ..

# Build frontend image
cd frontend
docker build -t frontend:latest .
cd ..
```

### 3. Load Images into Minikube

```bash
# Set Docker environment to Minikube
eval $(minikube docker-env)

# Tag and load images
docker tag backend:latest minikube/backend:latest
docker tag frontend:latest minikube/frontend:latest
```

### 4. Deploy with Helm

```bash
# Deploy backend
helm upgrade --install todo-backend ./backend-chart \
    --set image.repository=minikube/backend \
    --set image.tag=latest \
    --wait

# Deploy frontend
helm upgrade --install todo-frontend ./frontend-chart \
    --set image.repository=minikube/frontend \
    --set image.tag=latest \
    --wait
```

### 5. Access the Application

Once deployed, you can access the application:

```bash
# Get the frontend service NodePort
kubectl get service todo-frontend

# Get Minikube IP
minikube ip

# Access the application at http://<minikube-ip>:<nodeport>
```

## Scaling the Application

To scale the backend to 3 replicas:

```bash
helm upgrade todo-backend ./backend-chart --set replicaCount=3
```

## Health Checks

The backend includes health check endpoints:

```bash
# Check backend health
kubectl port-forward svc/todo-backend 8000:8000
curl http://localhost:8000/health
```

## Troubleshooting

If you encounter issues with Minikube networking on Windows, try:

```bash
minikube delete
minikube start --driver=hyperv
```

Or if Hyper-V is not available:

```bash
minikube start --driver=docker --force
```

## Architecture

- **Frontend**: React.js application served by Nginx
- **Backend**: FastAPI application
- **Database**: PostgreSQL (configured via environment variables)
- **Deployment**: Helm charts for both frontend and backend
- **Service Discovery**: Kubernetes services
- **Load Balancing**: NodePort service for external access