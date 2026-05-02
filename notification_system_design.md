# Notification System Design

## Overview
This document outlines the architecture for a scalable and reliable Notification System capable of delivering real-time alerts, emails, and SMS notifications to users.

## Components

### 1. Notification API Gateway
- **Role**: Entry point for all incoming notification requests.
- **Tech**: Node.js / Express
- **Functionality**: Authenticates requests, performs basic validation, and routes requests to the Notification Service.

### 2. Notification Service
- **Role**: Core business logic engine.
- **Tech**: Go or Node.js (TypeScript)
- **Functionality**: 
  - Validates request payloads.
  - Determines user preferences (e.g., Email vs SMS).
  - Pushes notification jobs to a Message Queue.

### 3. Message Broker (Queue)
- **Role**: Decouples the API from the delivery mechanisms and ensures reliability.
- **Tech**: RabbitMQ or Apache Kafka
- **Functionality**: Handles high throughput and retries. Queues can be separated by notification type (e.g., `email_queue`, `sms_queue`, `push_queue`).

### 4. Workers (Consumers)
- **Role**: Processes jobs from the Message Broker and interacts with 3rd-party providers.
- **Tech**: Node.js or Python
- **Functionality**: 
  - **Email Worker**: Integrates with SendGrid or AWS SES.
  - **SMS Worker**: Integrates with Twilio.
  - **Push Worker**: Integrates with Firebase Cloud Messaging (FCM) or Apple Push Notification service (APNs).

### 5. Database Layer
- **Role**: Stores user preferences, templates, and notification logs.
- **Tech**: PostgreSQL (Relational Data) & Redis (Caching/Rate Limiting)
- **Schema**:
  - `Users`: Stores contact details.
  - `Preferences`: Stores opt-in/opt-out settings per notification type.
  - `Templates`: Stores reusable HTML/Text templates.
  - `Logs`: Stores delivery status for auditing.

## Data Flow
1. **Trigger**: An internal service (e.g., Order Service) triggers a notification via the API Gateway.
2. **Processing**: The Notification Service fetches user preferences from the Database. If opted-in, it structures the payload and sends it to the Message Broker.
3. **Queuing**: The Message Broker stores the job.
4. **Delivery**: A Worker consumes the job, renders the template, and sends it via a 3rd-party API.
5. **Logging**: The Worker logs the success or failure in the Database.

## Scalability & Reliability
- **Horizontal Scaling**: All components (API, Service, Workers) can be scaled horizontally.
- **Retries & Dead Letter Queues (DLQ)**: If a 3rd-party provider is down, jobs are retried with exponential backoff. Failed jobs are moved to a DLQ for manual inspection.
- **Rate Limiting**: Redis is used to prevent spamming users and to respect 3rd-party API limits.

## Monitoring & Observability
- All services will integrate with the **Logging Middleware** to emit structured logs (`stack`, `level`, `package`, `message`).
- Logs are shipped to an evaluation server or centralized logging system (e.g., ELK Stack) for real-time monitoring and alerting.
