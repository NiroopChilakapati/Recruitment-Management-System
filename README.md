# Recruitment Management System

A full-stack **Recruitment Management System (RMS)** that streamlines the hiring process for administrators, recruiters, and candidates. The application enables companies to manage job openings, candidates to apply for jobs, recruiters to manage applications and schedule interviews, and candidates to respond to job offers.

## Live Demo

| Component                | Live URL                                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| **Frontend Application** | [Recruitment Management System](https://recruitment-management-system-57y.pages.dev/)               |
| **Backend API**          | [Spring Boot Backend](https://recruitment-management-backend-jyh5.onrender.com)                     |
| **GitHub Repository**    | [Recruitment Management System](https://github.com/NiroopChilakapati/Recruitment-Management-System) |

> Note: The backend is hosted on Render. Its free instance may take some time to start after a period of inactivity.

---

## Features

### Authentication

- JWT-based Authentication
- Role-based Authorization
- Secure Login and Registration
- Password Encryption using BCrypt
- Three user roles:
  - Admin
  - Recruiter
  - Candidate

### Admin

- Manage Companies
- Manage Recruiters
- View Jobs
- View Candidates
- Monitor Applications
- Dashboard Statistics

### Recruiter

- Company Management
- Create, Edit, and Delete Jobs
- View and Manage Applications
- Schedule Interviews
- Send Job Offers
- Dashboard with Analytics

### Candidate

- Create and Update Profile
- Profile Completion Indicator
- Browse Available Jobs
- Apply for Jobs
- Track Application Status
- View Interview Schedule
- Accept or Reject Job Offers
- Personal Dashboard

### UI Features

- Modern Responsive Design
- Bootstrap 5
- Bootstrap Icons
- Responsive Dashboard Cards
- Clean Navigation
- Professional Forms
- Data Tables
- Toast Notifications
- Protected Routes

---

## System Architecture

The React frontend communicates with the Spring Boot REST API. The backend handles authentication, business logic, authorization, and database operations.

```mermaid
flowchart TD
    U["Users"] --> FE["React 19 Frontend"]
    FE --> API["Spring Boot REST API"]
    API --> SEC["Spring Security + JWT"]
    SEC --> SVC["Service Layer"]
    SVC --> REP["Spring Data JPA / Hibernate"]
    REP --> DB[("TiDB Cloud Serverless<br/>MySQL Compatible")]
    DB --> REP
    REP --> SVC
    SVC --> API
    API --> FE
```

### Recruitment Workflow

```mermaid
flowchart TD
    START([Start]) --> LOGIN["Register / Login"]
    LOGIN --> AUTH{"Authenticate User"}
    AUTH -->|Admin| ADMIN["Admin Dashboard"]
    AUTH -->|Recruiter| REC["Recruiter Dashboard"]
    AUTH -->|Candidate| CAN["Candidate Dashboard"]
    AUTH -->|Invalid| LOGIN

    ADMIN --> COMP["Manage Companies"]
    ADMIN --> USERS["Manage Recruiters"]
    ADMIN --> MONITOR["Monitor Jobs and Applications"]

    REC --> JOB["Create and Manage Jobs"]
    JOB --> AVAILABLE["Jobs Available to Candidates"]

    CAN --> PROFILE["Create / Update Profile"]
    PROFILE --> BROWSE["Browse Jobs"]
    AVAILABLE --> BROWSE
    BROWSE --> APPLY["Apply for Job"]

    APPLY --> APP["Recruiter Reviews Application"]
    APP --> STATUS["Update Application Status"]
    STATUS --> INTERVIEW["Schedule Interview"]
    INTERVIEW --> NOTIFY["Candidate Views Interview Schedule"]
    NOTIFY --> OFFER["Recruiter Sends Job Offer"]
    OFFER --> DECISION{"Candidate Decision"}
    DECISION -->|Accept| ACCEPT["Offer Accepted"]
    DECISION -->|Reject| REJECT["Offer Rejected"]

    ACCEPT --> END([End])
    REJECT --> END
```

---

## Tech Stack

### Backend

- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven

### Frontend

- React 19
- Vite
- React Router
- Axios
- Bootstrap 5
- Bootstrap Icons

### Database

- TiDB Cloud Serverless
- MySQL-compatible database
- MySQL Connector/J

### Deployment

- **Frontend:** Cloudflare Pages
- **Backend:** Render
- **Database:** TiDB Cloud Serverless

---

## Project Structure

```text
Recruitment-Management/
│
├── recruitment-management-system/
│   └── Backend (Spring Boot)
│
└── recruitment-management-frontend/
    └── Frontend (React + Vite)
```

---

## Getting Started

### Prerequisites

- Java 17 or later
- Maven
- Node.js and npm
- MySQL-compatible database
- Git

### Backend Setup

Navigate to the backend directory:

```bash
cd recruitment-management-system
```

Configure your database connection in:

```text
src/main/resources/application.properties
```

Example local database configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/recruitment_db
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Configure the required JWT properties and other application settings in your local properties file.

Run the backend:

```bash
mvn spring-boot:run
```

Backend runs locally at:

```text
http://localhost:8080
```

### Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd recruitment-management-frontend
```

Install dependencies:

```bash
npm install
```

Configure the backend API URL in the frontend `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs locally at:

```text
http://localhost:5173
```

---

## API Modules

The backend provides REST APIs for:

- Authentication
- Company Management
- Job Management
- Candidate Profiles
- Job Applications
- Interview Scheduling
- Job Offers
- Notifications

---

## Security

- Spring Security
- JWT Authentication
- Role-Based Authorization
- BCrypt Password Encryption
- Protected REST APIs
- Stateless Authentication

---

## Future Enhancements

- Email Notifications
- Resume Upload and File Storage
- Advanced Job Search and Filtering
- Pagination
- Export Reports
- Interview Feedback
- AI-Based Resume Screening
- Docker Deployment
- CI/CD Pipeline

---

## Author

**Hema Sai Naga Niroop**

- GitHub: [NiroopChilakapati](https://github.com/NiroopChilakapati)
- Project Repository: [Recruitment Management System](https://github.com/NiroopChilakapati/Recruitment-Management-System)

---

## License

This project is developed for learning and portfolio purposes.
