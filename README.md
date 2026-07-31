# Recruitment Management System

A full-stack **Recruitment Management System (RMS)** that streamlines the hiring process for recruiters and candidates. The application enables companies to post jobs, candidates to apply, recruiters to manage applications, schedule interviews, send offers, and candidates to accept or reject offers.

---

## Features

### Authentication

- JWT-based Authentication
- Role-based Authorization
- Secure Login & Registration
- Roles:
  - Admin
  - Recruiter
  - Candidate

---

### Admin

- Manage Companies
- Manage Recruiters
- View Jobs
- View Candidates
- Monitor Applications
- Dashboard Statistics

---

### Recruiter

- Company Management
- Job Posting
- Edit/Delete Jobs
- View Applications
- Schedule Interviews
- Send Job Offers
- Dashboard with Analytics

---

### Candidate

- Create & Update Profile
- Profile Completion Indicator
- Browse Available Jobs
- Apply for Jobs
- Track Applications
- View Interview Schedule
- Accept/Reject Job Offers
- Personal Dashboard

---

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

## Tech Stack

### Backend

- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- PostgreSQL
- JWT Authentication
- Maven

---

### Frontend

- React 19
- Vite
- React Router
- Axios
- Bootstrap 5
- Bootstrap Icons

---

## Project Structure

```
Recruitment-Management/
│
├── recruitment-management-backend/
│
└── recruitment-management-frontend/
```

---

## Database

- PostgreSQL

Example configuration:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/recruitment_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

---

### Backend

```bash
cd recruitment-management-backend
```

Create

```
src/main/resources/application.properties
```

using

```
application-example.properties
```

Run

```bash
mvn spring-boot:run
```

Backend runs on

```
http://localhost:8080
```

---

### Frontend

```bash
cd recruitment-management-frontend
npm install
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## API Features

- Authentication APIs
- Company APIs
- Job APIs
- Candidate APIs
- Application APIs
- Interview APIs
- Offer APIs

---

## Security

- Spring Security
- JWT Authentication
- Role-Based Authorization
- Password Encryption (BCrypt)
- Protected REST APIs

---

## Screenshots

Add screenshots of:

- Home Page
- Login
- Register
- Admin Dashboard
- Recruiter Dashboard
- Candidate Dashboard
- Job Management
- Candidate Profile
- Interview Management
- Offer Management

---

## Future Enhancements

- Email Notifications
- Resume Upload
- File Storage
- Search & Filtering
- Pagination
- Export Reports
- Interview Feedback
- AI Resume Screening
- Docker Deployment
- CI/CD Pipeline

---

## Author

**Hema Sai Naga Niroop**

GitHub:
https://github.com/NiroopChilakapati

LinkedIn:
(Add your LinkedIn URL)

---

## License

This project is developed for learning and portfolio purposes.
