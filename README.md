# Notification System - Full Stack Assignment

This repository contains a full-stack solution featuring a custom logging middleware, a backend service, and a frontend application.

## Folder Structure

- `logging_middleware/`: Reusable TypeScript logging package.
- `notification_app_be/`: Express backend integrating the logging middleware.
- `notification_app_fe/`: React + Vite frontend integrating the logging middleware.
- `notification_system_design.md`: Architecture document for a scalable notification system.

## Getting Started

1. **Install Dependencies and Build Middleware:**
   ```bash
   cd logging_middleware
   npm install
   npm run build
   ```

2. **Run Backend:**
   ```bash
   cd notification_app_be
   npm install
   npm run dev
   ```

3. **Run Frontend:**
   ```bash
   cd notification_app_fe
   npm install
   npm run dev
   ```

## Note
The logging middleware communicates with the evaluation test server. Validations are strictly enforced for Stack, Level, and Package as per the constraints.
"# RA2311003020247" 
