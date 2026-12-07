import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layouts/MainLayout";

// ======================================================
// PUBLIC PAGES
// ======================================================
import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// ======================================================
// DASHBOARD PAGES
// ======================================================
import AdminDashboard from "../pages/admin/AdminDashboard";
import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";
import CandidateDashboard from "../pages/candidate/CandidateDashboard";

// ======================================================
// ADMIN PAGES
// ======================================================
// Connected to: src/pages/admin/ManageCandidates.jsx
import ManageCandidates from "../pages/admin/ManageCandidates";

// ======================================================
// COMPANY PAGES
// ======================================================
import CompanyList from "../pages/company/CompanyList";
import AddCompany from "../pages/company/AddCompany";
import EditCompany from "../pages/company/EditCompany";

// ======================================================
// ADMIN / RECRUITER JOB PAGES
// ======================================================
import JobList from "../pages/job/JobList";
import AddJob from "../pages/job/AddJob";
import EditJob from "../pages/job/EditJob";

// ======================================================
// ADMIN / RECRUITER APPLICATION PAGES
// ======================================================
import ApplicationList from "../pages/application/ApplicationList";

// ======================================================
// ADMIN / RECRUITER INTERVIEW PAGES
// ======================================================
import InterviewList from "../pages/interview/InterviewList";
import AddInterview from "../pages/interview/AddInterview";
import EditInterview from "../pages/interview/EditInterview";

// ======================================================
// ADMIN / RECRUITER OFFER PAGES
// ======================================================
import OfferList from "../pages/offer/OfferList";

// ======================================================
// CANDIDATE PAGES
// ======================================================
// Connected to: src/pages/candidate/BrowseJobs.jsx
import BrowseJobs from "../pages/candidate/BrowseJobs";

// Connected to: src/pages/candidate/JobDetails.jsx
import JobDetails from "../pages/candidate/JobDetails";

// Connected to: src/pages/candidate/MyApplications.jsx
import MyApplications from "../pages/candidate/MyApplications";

// Connected to: src/pages/candidate/MyInterviews.jsx
import MyInterviews from "../pages/candidate/MyInterviews";

// Connected to: src/pages/candidate/MyOffers.jsx
import MyOffers from "../pages/candidate/MyOffers";

// Connected to: src/pages/candidate/MyProfile.jsx
import MyProfile from "../pages/candidate/MyProfile";

// Connected to: src/pages/candidate/EditProfile.jsx
import EditProfile from "../pages/candidate/EditProfile";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Common layout: Navbar + page content through Outlet */}
        <Route element={<MainLayout />}>
          {/* ==================================================
              PUBLIC ROUTES
          ================================================== */}

          {/* Home page: src/pages/Home.jsx */}
          <Route path="/" element={<Home />} />

          {/* Login page: src/pages/auth/Login.jsx */}
          <Route path="/login" element={<Login />} />

          {/* Registration page: src/pages/auth/Register.jsx */}
          <Route path="/register" element={<Register />} />

          {/* ==================================================
              DASHBOARD ROUTES
          ================================================== */}

          {/* Admin dashboard: src/pages/admin/AdminDashboard.jsx */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Recruiter dashboard: src/pages/recruiter/RecruiterDashboard.jsx */}
          <Route
            path="/recruiter"
            element={
              <ProtectedRoute allowedRoles={["RECRUITER"]}>
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />

          {/* Candidate dashboard: src/pages/candidate/CandidateDashboard.jsx */}
          <Route
            path="/candidate"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <CandidateDashboard />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              ADMIN CANDIDATE MANAGEMENT
          ================================================== */}

          {/* Candidate management: src/pages/admin/ManageCandidates.jsx */}
          <Route
            path="/admin/candidates"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <ManageCandidates />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              COMPANY ROUTES
          ================================================== */}

          {/* Company listing: src/pages/company/CompanyList.jsx */}
          <Route
            path="/companies"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <CompanyList />
              </ProtectedRoute>
            }
          />

          {/* Add company: src/pages/company/AddCompany.jsx */}
          <Route
            path="/companies/add"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <AddCompany />
              </ProtectedRoute>
            }
          />

          {/* Edit company: src/pages/company/EditCompany.jsx */}
          <Route
            path="/companies/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <EditCompany />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              ADMIN / RECRUITER JOB ROUTES
          ================================================== */}

          {/* Job listing: src/pages/job/JobList.jsx */}
          <Route
            path="/jobs"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <JobList />
              </ProtectedRoute>
            }
          />

          {/* Add job: src/pages/job/AddJob.jsx */}
          <Route
            path="/jobs/add"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <AddJob />
              </ProtectedRoute>
            }
          />

          {/* Edit job: src/pages/job/EditJob.jsx */}
          <Route
            path="/jobs/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <EditJob />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              CANDIDATE JOB ROUTES
          ================================================== */}

          {/* Browse active jobs: src/pages/candidate/BrowseJobs.jsx */}
          <Route
            path="/jobs/active"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <BrowseJobs />
              </ProtectedRoute>
            }
          />

          {/* View job details: src/pages/candidate/JobDetails.jsx */}
          <Route
            path="/jobs/:jobId"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <JobDetails />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              ADMIN / RECRUITER APPLICATION ROUTES
          ================================================== */}

          {/* All applications: src/pages/application/ApplicationList.jsx */}
          <Route
            path="/applications"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <ApplicationList />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              CANDIDATE APPLICATION ROUTES
          ================================================== */}

          {/* My applications: src/pages/candidate/MyApplications.jsx */}
          <Route
            path="/my-applications"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyApplications />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              ADMIN / RECRUITER INTERVIEW ROUTES
          ================================================== */}

          {/* Interview listing: src/pages/interview/InterviewList.jsx */}
          <Route
            path="/interviews"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <InterviewList />
              </ProtectedRoute>
            }
          />

          {/* Add interview: src/pages/interview/AddInterview.jsx */}
          <Route
            path="/interviews/add"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <AddInterview />
              </ProtectedRoute>
            }
          />

          {/* Edit interview: src/pages/interview/EditInterview.jsx */}
          <Route
            path="/interviews/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <EditInterview />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              CANDIDATE INTERVIEW ROUTES
          ================================================== */}

          {/* My interviews: src/pages/candidate/MyInterviews.jsx */}
          <Route
            path="/my-interviews"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyInterviews />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              ADMIN / RECRUITER OFFER ROUTES
          ================================================== */}

          {/* Offer listing: src/pages/offer/OfferList.jsx */}
          <Route
            path="/offers"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <OfferList />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              CANDIDATE OFFER ROUTES
          ================================================== */}

          {/* My offers: src/pages/candidate/MyOffers.jsx */}
          <Route
            path="/my-offers"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyOffers />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              CANDIDATE PROFILE ROUTES
          ================================================== */}

          {/* View profile: src/pages/candidate/MyProfile.jsx */}
          <Route
            path="/candidate/my-profile"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyProfile />
              </ProtectedRoute>
            }
          />

          {/* Edit profile: src/pages/candidate/EditProfile.jsx */}
          <Route
            path="/candidate/edit-profile"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <EditProfile />
              </ProtectedRoute>
            }
          />

          {/* ==================================================
              FALLBACK ROUTE
          ================================================== */}

          {/* Redirect unknown URLs to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
