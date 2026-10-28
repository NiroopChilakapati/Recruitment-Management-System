import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import useAuth from "../hooks/useAuth";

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

function PublicHomeRoute() {
  const { isAuthenticated, role } = useAuth();

  const dashboardPaths = {
    ADMIN: "/admin",
    RECRUITER: "/recruiter",
    CANDIDATE: "/candidate",
  };

  if (isAuthenticated && dashboardPaths[role]) {
    return <Navigate to={dashboardPaths[role]} replace />;
  }

  return <Home />;
}

function GuestOnlyRoute({ children }) {
  const { isAuthenticated, role } = useAuth();

  const dashboardPaths = {
    ADMIN: "/admin",
    RECRUITER: "/recruiter",
    CANDIDATE: "/candidate",
  };

  if (isAuthenticated && dashboardPaths[role]) {
    return <Navigate to={dashboardPaths[role]} replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicHomeRoute />} />

          <Route
            path="/login"
            element={
              <GuestOnlyRoute>
                <Login />
              </GuestOnlyRoute>
            }
          />

          <Route
            path="/register"
            element={
              <GuestOnlyRoute>
                <Register />
              </GuestOnlyRoute>
            }
          />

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

          {/* Companies */}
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

          {/* Jobs */}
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

          <Route
            path="/jobs/active"
            element={
              <ProtectedRoute allowedRoles={["CANDIDATE"]}>
                <BrowseJobs />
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

          {/* Applications */}
          <Route
            path="/applications"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <ApplicationList />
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

          {/* Interviews */}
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
                <AddInterview />
              </ProtectedRoute>
            }
          />

          <Route
            path="/interviews/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <EditInterview />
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

          {/* Offers */}
          <Route
            path="/offers"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
                <OfferList />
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

          {/* Candidate profile */}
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

          {/* Unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default AppRoutes;
