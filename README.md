
# Task Management Dashboard

A full-stack task management application built using React, TypeScript, ASP.NET Core, and SQLite.

## Features

- Create new tasks
- View saved tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Filter tasks by All, Active, or Completed
- Persist task data using SQLite
- Responsive dark-themed dashboard

## Technologies Used

### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend
- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQLite

### Testing
- xUnit
- Entity Framework Core InMemory
- Vitest
- React Testing Library

### Version Control
- Git
- GitHub

## Project Structure

TaskManagementDashboard/
- frontend/ - React and TypeScript application
- backend/ - ASP.NET Core REST API and SQLite integration
- Backend.Tests/ - Automated C# tests

## Getting Started

### Requirements

- Node.js and npm
- .NET 10 SDK

### Backend Setup

Open a terminal:

```powershell
cd backend
dotnet restore
dotnet ef database update
dotnet run
```

The backend runs at http://localhost:5285 by default for this project's development configuration.

### Frontend Setup

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd` if `npm` is blocked by the execution policy.

Open http://localhost:5173 in your browser.

## Running Tests

### Backend

From the main project folder:

```powershell
dotnet test Backend.Tests/Backend.Tests.csproj
```

### Frontend

From the frontend folder:

```powershell
npm exec vitest run -- --environment jsdom
```

## What I Learned

This project helped me practice:

- Building user interfaces with React and TypeScript
- Developing REST APIs with ASP.NET Core
- Connecting a frontend to a backend using HTTP requests
- Managing persistent data with Entity Framework Core and SQLite
- Writing automated tests for frontend and backend components
- Using Git for version control

## Future Improvements

- Additional API integration tests
- More comprehensive frontend testing
- Improved error handling
- Authentication and user accounts

## Screenshot

![Task Management Dashboard](screenshots/dashboard.png)