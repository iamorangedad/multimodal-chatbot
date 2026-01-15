#!/bin/bash

set -e

echo "🚀 Building and deploying Multi-Modal Chatbot to Kubernetes..."

# Build and push Docker images
echo "📦 Building Docker images..."
docker build -t multimodal-chatbot-backend:latest ./backend
docker build -t multimodal-chatbot-frontend:latest ./frontend

# Tag images for your registry (replace with your registry)
echo "🏷️  Tagging images for registry..."
docker tag multimodal-chatbot-backend:latest your-registry/multimodal-chatbot-backend:latest
docker tag multimodal-chatbot-frontend:latest your-registry/multimodal-chatbot-frontend:latest

# Push images (replace with your registry)
echo "⬆️  Pushing images to registry..."
docker push your-registry/multimodal-chatbot-backend:latest
docker push your-registry/multimodal-chatbot-frontend:latest

# Apply Kubernetes manifests
echo "☸️  Applying Kubernetes manifests..."
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/llm-service.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
kubectl apply -f k8s/ingress.yaml

# Wait for deployments to be ready
echo "⏳ Waiting for deployments to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/chatbot-backend -n multimodal-chatbot
kubectl wait --for=condition=available --timeout=300s deployment/chatbot-frontend -n multimodal-chatbot

echo "✅ Deployment complete!"
echo "🌐 Access your chatbot at: http://chatbot.yourdomain.com"
echo "📊 Check status with: kubectl get pods -n multimodal-chatbot"