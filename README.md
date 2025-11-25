# Microshop – Cloud-Native E-Commerce Demo Platform

Microshop is a cloud-native microservices application deployed across a Virtual Machine and Azure Functions.  
It demonstrates real-life distributed system design, container orchestration, API gateway routing, and serverless event processing.

---

## 📦 Architecture Overview

The system is composed of:

### **1. VM-Based Microservices (Docker)**  
- **Product Service**  
- **Order Service**  
- **User Service**  
- **Payment Service**  
- **Notification Service**  
- **Nginx API Gateway**

Each service runs inside a Docker container, exposing internal ports and being routed publicly via Nginx.

### **2. Azure Functions**
- `GetProducts` — Fetches products from the VM microservice  
- `ProcessOrder` — Sends orders from client to VM services  
- `Cleanup` — Scheduled maintenance task (Timer Trigger)  
- `BlobProcessor` — Triggered on blob upload  
- `EventGridHandler` — Triggered by Event Grid notifications  

---

## 🧭 API Gateway Routes

| Route Prefix | Service |
|--------------|---------|
| `/products/` | Product Service |
| `/orders/`   | Order Service |
| `/users/`    | User Service |
| `/payment/`  | Payment Service |
| `/notify/`   | Notification Service |

Example:

```bash
curl http://<VM-IP>/products/api/products
