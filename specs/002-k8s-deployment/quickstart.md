# Quickstart Guide: Cloud Native Todo Chatbot - Local Kubernetes Deployment

## Prerequisites

- Docker installed and running
- Minikube installed and configured
- kubectl installed
- Helm installed
- Gordon (Docker AI Agent) available
- kubectl-ai or Kagent available

## Setup Instructions

### 1. Start Minikube
```bash
minikube start
```

### 2. Generate Docker Images using Gordon
For the frontend:
```bash
# Gordon will generate the Dockerfile and build the image
gordon generate dockerfile for frontend react app
gordon build image frontend:latest
```

For the backend:
```bash
# Gordon will generate the Dockerfile and build the image
gordon generate dockerfile for backend fastapi app
gordon build image backend:latest
```

### 3. Generate Helm Charts using kubectl-ai or Kagent
For the frontend:
```bash
kubectl-ai generate helm chart for frontend --replicas 2 --expose NodePort
```

For the backend:
```bash
kubectl-ai generate helm chart for backend --replicas 1 --with-health-checks
```

### 4. Deploy using Helm
Install the frontend:
```bash
helm install todo-frontend ./frontend-chart
```

Install the backend:
```bash
helm install todo-backend ./backend-chart
```

### 5. Expose Frontend Service
```bash
kubectl expose deployment todo-frontend --type=NodePort --port=80
```

### 6. Verify Deployment
Check if all pods are running:
```bash
kubectl get pods
```

Check services:
```bash
kubectl get services
```

### 7. Access the Application
Get the frontend service URL:
```bash
minikube service todo-frontend --url
```

Visit the URL in your browser to access the Todo Chatbot.

## Scaling the Application
To scale the backend to 3 replicas:
```bash
helm upgrade todo-backend ./backend-chart --set replicaCount=3
```

## Troubleshooting
- If pods are not starting, check logs: `kubectl logs <pod-name>`
- If services are not accessible, verify NodePort assignment: `kubectl get svc`
- If images are not found, ensure they are built and available in Minikube: `minikube ssh docker images`