# Data Model: Cloud Native Todo Chatbot - Local Kubernetes Deployment

## Key Entities

### Deployment Configuration
- **Definition**: Defines how applications are deployed to Kubernetes
- **Attributes**: 
  - replicaCount: number of pod replicas
  - image: container image name and tag
  - resources: CPU and memory limits/requests
  - environment: environment variables
  - healthChecks: liveness and readiness probe configurations

### Helm Chart
- **Definition**: Package format for Kubernetes applications that includes templates and default values
- **Attributes**:
  - name: chart name
  - version: chart version
  - templates: Kubernetes manifest templates
  - values: default configuration values
  - dependencies: chart dependencies

### Kubernetes Service
- **Definition**: Abstraction that defines a logical set of pods and a policy for accessing them
- **Attributes**:
  - name: service name
  - type: service type (ClusterIP, NodePort, LoadBalancer)
  - ports: port mappings
  - selector: pod selector labels

### Minikube Cluster
- **Definition**: Local Kubernetes environment for development and testing
- **Attributes**:
  - name: cluster name
  - driver: VM driver (VirtualBox, VMware, etc.)
  - cpus: number of CPUs allocated
  - memory: amount of memory allocated
  - disk: disk space allocated