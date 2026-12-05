
# Task Management Dashboard — Azure Cloud Edition

A full-stack task management application built using React,
TypeScript, ASP.NET Core, and Entity Framework Core, deployed
to Microsoft Azure through an automated Azure DevOps CI/CD
pipeline.

The application supports SQLite for local development and
Azure SQL Database for cloud deployment.

## Features

- Create new tasks
- View saved tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Filter tasks by All, Active, or Completed
- Persistent local and cloud database storage
- Responsive dark-themed dashboard
- Automated frontend and backend testing
- Automated cloud deployment
- Passwordless cloud database authentication
- IP-based backend access restrictions
- Azure cost monitoring and budget alerts

## Technologies Used

### Frontend

- React
- TypeScript
- Vite
- CSS

### Backend

- C#
- .NET 10
- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- Azure SQL Database

### Cloud and DevOps

- Microsoft Azure
- Azure App Service
- Azure Static Web Apps
- Azure SQL Database
- Azure DevOps Pipelines
- Azure Resource Manager
- Azure CLI
- Azure Cost Management
- Microsoft Entra ID
- Managed Identity
- Workload Identity Federation
- YAML
- CI/CD
- Linux-based pipeline agents

### Testing

- xUnit
- Entity Framework Core InMemory
- Vitest
- React Testing Library

### Version Control

- Git
- GitHub

## Cloud Architecture

```mermaid
flowchart TD
    User[User Browser]
    Frontend[Azure Static Web Apps - React and TypeScript]
    Backend[Azure App Service - ASP.NET Core REST API]
    Database[(Azure SQL Database)]

    User --> Frontend
    Frontend -->|HTTPS REST Requests| Backend
    Backend -->|Managed Identity| Database
```

### Local Development

- React frontend runs on localhost.
- ASP.NET Core provides REST API endpoints.
- SQLite provides local persistent storage.

### Cloud Deployment

- Azure Static Web Apps hosts the React frontend.
- Azure App Service hosts the ASP.NET Core backend.
- Azure SQL Database provides persistent cloud storage.
- System-assigned Managed Identity enables passwordless
  database authentication.
- Environment-based configuration selects the appropriate
  API endpoint and database provider.

## Automated CI/CD Pipeline

The Azure DevOps pipeline automatically builds, tests,
packages, and deploys the application.

```mermaid
flowchart TD
    GitHub[GitHub Repository]
    Build[Build and Test Application]
    Backend[Deploy Backend to Azure App Service]
    Frontend[Deploy Frontend to Azure Static Web Apps]

    GitHub --> Build
    Build -->|Tests Passed| Backend
    Backend -->|Deployment Successful| Frontend
```

### Stage 1 — Build and Test

Backend:

- Install .NET 10 SDK
- Restore NuGet dependencies
- Build ASP.NET Core application
- Execute xUnit tests
- Publish and package backend
- Publish backend pipeline artifact

Frontend:

- Install Node.js 24
- Install npm dependencies
- Run dependency vulnerability checks
- Build React and TypeScript application
- Execute Vitest tests
- Publish frontend test results
- Publish frontend pipeline artifact

### Stage 2 — Deploy Backend

- Download backend pipeline artifact
- Authenticate using Workload Identity Federation
- Deploy ASP.NET Core API to Azure App Service

### Stage 3 — Deploy Frontend

- Download compiled frontend artifact
- Deploy to Azure Static Web Apps
- Use a protected pipeline deployment token

Cloud deployment stages run on the main branch after
successful completion of the required preceding stages.

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/{id} | Update an existing task |
| DELETE | /api/tasks/{id} | Delete a task |

## Security

The project implements the following security controls:

- System-assigned Managed Identity for Azure SQL access
- Passwordless database authentication
- Workload Identity Federation for backend deployment
- Resource group-scoped Azure service connection
- Protected frontend deployment token
- Azure SQL firewall rules
- IP-based backend access restrictions
- Restricted Cross-Origin Resource Sharing (CORS)
- HTTPS communication
- Database permissions limited to required CRUD operations
- Automated npm dependency vulnerability checks

The hosted frontend is accessible publicly, but backend
functionality is restricted to authorized IP addresses.

The deployment management endpoint requires authentication
but remains network-accessible for automated deployment.

This is a restricted-access portfolio deployment rather than
a fully hardened multi-user production application.

## Cost Management

The cloud application uses:

- Azure App Service Free F1 plan
- Azure Static Web Apps Free plan
- Azure SQL Database

Azure Cost Management is used to monitor cloud spending.

A monthly CA$1 budget has been configured to provide
notifications of unexpected spending.

Budget alerts do not enforce a hard spending limit.

## Project Structure

```text
TaskManagementDashboard-Azure/
├── frontend/
│   └── React and TypeScript application
├── backend/
│   └── ASP.NET Core REST API
├── Backend.Tests/
│   └── Automated xUnit tests
├── screenshots/
├── azure-pipelines.yml
├── .gitignore
└── README.md
```

## Getting Started

### Requirements

- Node.js 24 and npm
- .NET 10 SDK
- Entity Framework Core CLI tools
- Git

### Backend Setup

Open a terminal:

```powershell
cd backend
dotnet restore
dotnet ef database update --context AppDbContext
dotnet run
```

The backend runs at:

http://localhost:5285

SQLite is used when the Azure SQL connection string
is not configured.

### Frontend Setup

Open a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

On Windows PowerShell, use `npm.cmd` if `npm` is blocked
by the execution policy.

Open:

http://localhost:5173

### Environment Configuration

The frontend uses the `VITE_API_URL` environment variable
to select its API endpoint.

When this variable is not configured, the frontend uses
the local ASP.NET Core API.

The backend uses the `AzureSql` connection string to
select Azure SQL Database for cloud deployment.

Cloud configuration and deployment credentials are managed
through Azure and protected pipeline variables.

## Running Tests

### Backend

From the project root:

```powershell
dotnet test Backend.Tests/Backend.Tests.csproj
```

### Frontend

From the frontend directory:

```powershell
npx.cmd vitest run --environment jsdom
```

### Verified Test Results

| Test Suite | Passed | Failed |
|------------|--------|--------|
| Backend xUnit | 4 | 0 |
| Frontend Vitest | 2 | 0 |
| Total | 6 | 0 |

All six automated tests passed during the verified
Azure DevOps pipeline deployment.

## Cloud Deployment Verification

The following operations were manually verified using
the Azure-hosted application:

- Retrieve existing database records
- Create new tasks
- Edit task titles
- Toggle task completion
- Filter active and completed tasks
- Persist changes after browser refresh
- Delete tasks
- Confirm deleted records remain deleted after refresh

All three Azure DevOps pipeline stages completed
successfully.

## What I Learned

This project helped me develop practical experience with:

- Full-stack development using React and TypeScript
- REST API development using ASP.NET Core
- Database abstraction using Entity Framework Core
- Local and cloud database configuration
- Azure cloud application deployment
- Automated CI/CD pipeline development
- YAML pipeline configuration
- Automated testing and artifact management
- Microsoft Entra ID and Managed Identity
- Workload Identity Federation
- Cloud network security and firewall configuration
- Cloud troubleshooting and diagnostic logging
- Azure CLI resource management
- Cloud cost monitoring
- Git and GitHub version control

## Future Improvements

- Authentication and individual user accounts
- Additional API integration tests
- More comprehensive frontend testing
- Improved loading indicators and error handling
- Application monitoring and telemetry
- Infrastructure as Code
- Further production security hardening

## Screenshots

### Task Management Dashboard

![Task Management Dashboard](screenshots/dashboard.png)
