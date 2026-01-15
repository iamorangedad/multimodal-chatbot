# Multi-Modal Chatbot

A production-ready multi-modal chatbot that supports both text and image inputs, deployable on Kubernetes with on-premise LLM integration.

## Features

- 🤖 Multi-modal AI chat (text + images)
- 🐳 Docker containerization
- ☸️ Kubernetes deployment ready
- 🔗 On-premise LLM connectivity
- 🎨 Modern React frontend with Material-UI
- ⚡ FastAPI backend
- 📊 Health checks and monitoring
- 🔒 Configuration management with Secrets

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │   FastAPI       │    │   On-Premise    │
│   (Frontend)    │◄──►│   Backend       │◄──►│   LLM Service   │
│   Port: 80      │    │   Port: 8000    │    │   Port: 11434   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)
- Kubernetes cluster (for production deployment)
- On-premise LLM service (e.g., Ollama with LLaVA model)

### Local Development

1. **Clone and setup:**
   ```bash
   cd multimodal-chatbot
   ```

2. **Backend setup:**
   ```bash
   cd backend
   pip install -r requirements.txt
   cp .env.example .env
   # Edit .env with your LLM endpoint
   uvicorn main:app --reload
   ```

3. **Frontend setup:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Docker Compose (recommended):**
   ```bash
   # Edit docker-compose.yml with your LLM endpoint
   docker-compose up -d
   ```

### Production Deployment

1. **Configure your on-premise LLM:**
   ```bash
   # Edit k8s/configmap.yaml and k8s/secrets.yaml
   # Update the LLM endpoint and API keys
   ```

2. **Build and deploy:**
   ```bash
   # Update the deploy.sh script with your container registry
   ./deploy.sh
   ```

3. **Configure Ingress:**
   ```bash
   # Update k8s/ingress.yaml with your domain
   # Ensure you have an Ingress controller installed
   ```

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `ON_PREMISE_LLM_ENDPOINT` | Your LLM service endpoint | `http://localhost:11434` |
| `LLM_MODEL_NAME` | Model to use for multi-modal chat | `llava` |
| `LLM_TIMEOUT` | Request timeout in seconds | `60` |

### Kubernetes Configuration

- **ConfigMap**: `k8s/configmap.yaml` - Environment variables
- **Secrets**: `k8s/secrets.yaml` - API keys and sensitive data
- **Services**: `k8s/*-service.yaml` - Network endpoints
- **Deployments**: `k8s/*-deployment.yaml` - Pod specifications

## API Endpoints

- `GET /` - Health check
- `GET /health` - Detailed health status
- `POST /chat` - JSON chat endpoint
- `POST /chat/upload` - Multipart form chat with image upload

## Frontend Features

- Real-time chat interface
- Image upload and preview
- Message history
- Error handling
- Responsive design
- Material-UI components

## Monitoring

### Health Checks

- **Backend**: `/health` endpoint
- **Frontend**: Root path `/`
- **LLM Service**: Connection status via health endpoint

### Kubernetes Probes

- **Liveness Probe**: Checks if service is responsive
- **Readiness Probe**: Checks if service is ready to receive traffic
- **Resource Limits**: Memory and CPU constraints defined

## Security

- CORS configuration
- Input validation
- Secret management
- Network policies (configure as needed)

## Troubleshooting

### Common Issues

1. **LLM Connection Failed**:
   - Check `ON_PREMISE_LLM_ENDPOINT` configuration
   - Verify network connectivity to LLM service
   - Ensure LLM service is running and accessible

2. **Image Upload Issues**:
   - Check file size limits (max 10MB)
   - Verify supported image formats
   - Check nginx proxy configuration

3. **Kubernetes Deployment Issues**:
   - Verify image registry access
   - Check resource limits
   - Review pod logs: `kubectl logs -n multimodal-chatbot deployment/chatbot-backend`

### Logs

```bash
# Backend logs
kubectl logs -n multimodal-chatbot deployment/chatbot-backend

# Frontend logs  
kubectl logs -n multimodal-chatbot deployment/chatbot-frontend

# All pods
kubectl get pods -n multimodal-chatbot
```

## Development

### Backend Development

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development

```bash
cd frontend
npm install
npm start
```

### Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

## Production Considerations

- **Scaling**: Adjust replica counts in deployment manifests
- **Storage**: Configure persistent volumes for logs if needed
- **Security**: Implement network policies and RBAC
- **Backup**: Regular backups of configuration and data
- **Updates**: Use rolling updates for zero-downtime deployments

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review pod logs and events
3. Verify configuration files
4. Test LLM service connectivity independently