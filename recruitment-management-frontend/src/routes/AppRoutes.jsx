import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import AdminDashboard from "../pages/admin/AdminDashboard";
import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";
import CandidateDashboard from "../pages/candidate/CandidateDashboard";

import CompanyList from "../pages/company/CompanyList";
import AddCompany from "../pages/company/AddCompany";
import EditCompany from "../pages/company/EditCompany";

import JobList from "../pages/job/JobList";
import AddJob from "../pages/job/AddJob";
import EditJob from "../pages/job/EditJob";

import ApplicationList from "../pages/application/ApplicationList";
import InterviewList from "../pages/interview/InterviewList";
import AddInterview from "../pages/interview/AddInterview";
import EditInterview from "../pages/interview/EditInterview";

import BrowseJobs from "../pages/candidate/BrowseJobs";
import MyApplications from "../pages/candidate/MyApplications";
import MyInterviews from "../pages/candidate/MyInterviews";
import MyOffers from "../pages/candidate/MyOffers";
import JobDetails from "../pages/candidate/JobDetails";

import OfferList from "../pages/offer/OfferList";
import MyProfile from "../pages/candidate/MyProfile";
import EditProfile from "../pages/candidate/EditProfile";

function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboards */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recruiter"
            element={
              <ProtectedRoute allowedRoles={["RECRUITER"]}>
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <CandidateDashboard />
              </ProtectedRoute>
            }
          />

          {/* Company */}
          <Route
            path="/companies"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <CompanyList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/companies/add"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <AddCompany />
              </ProtectedRoute>
            }
          />

          <Route
            path="/companies/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <EditCompany />
              </ProtectedRoute>
            }
          />

          {/* Job */}
          <Route
            path="/jobs"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <JobList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs/add"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <AddJob />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <EditJob />
              </ProtectedRoute>
            }
          />

          {/* Application */}
          <Route
            path="/applications"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <ApplicationList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/applications/add"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                {" "}
                <AddApplication />
              </ProtectedRoute>
            }
          />

          <Route
            path="/applications/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                {" "}
                <EditApplication />
              </ProtectedRoute>
            }
          />

          {/* Interview */}
          <Route
            path="/interviews"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <InterviewList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/interviews/add"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                {" "}
                <AddInterview />
              </ProtectedRoute>
            }
          />

          <Route
            path="/interviews/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                {" "}
                <EditInterview />
              </ProtectedRoute>
            }
          />

          {/* Offer */}
          <Route
            path="/offers"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <OfferList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobs/active"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <BrowseJobs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-applications"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-interviews"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyInterviews />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-offers"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyOffers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidate/my-profile"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <MyProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/edit-profile"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <EditProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobs/:jobId"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <JobDetails />
              </ProtectedRoute>
            }
          />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default AppRoutes;
