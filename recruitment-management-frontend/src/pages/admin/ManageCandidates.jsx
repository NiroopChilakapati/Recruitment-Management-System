import { useEffect, useMemo, useState } from "react";
import candidateService from "../../services/candidateService";

function ManageCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await candidateService.getAllCandidatesForAdmin();
      setCandidates(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load candidates. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const fullName =
        `${candidate.firstName || ""} ${candidate.lastName || ""}`.toLowerCase();

      const search = searchTerm.toLowerCase();

      const matchesSearch =
        fullName.includes(search) ||
        (candidate.email || "").toLowerCase().includes(search) ||
        (candidate.currentDesignation || "").toLowerCase().includes(search) ||
        (candidate.skills || "").toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" && candidate.enabled) ||
        (statusFilter === "BLOCKED" && !candidate.enabled);

      return matchesSearch && matchesStatus;
    });
  }, [candidates, searchTerm, statusFilter]);

  const activeCount = candidates.filter(
    (candidate) => candidate.enabled,
  ).length;

  const blockedCount = candidates.filter(
    (candidate) => !candidate.enabled,
  ).length;

  const getFullName = (candidate) =>
    `${candidate.firstName || ""} ${candidate.lastName || ""}`.trim();

  const getInitials = (candidate) =>
    `${candidate.firstName?.charAt(0) || ""}${candidate.lastName?.charAt(0) || ""}`.toUpperCase();

  const handleStatusChange = async (candidate) => {
    const action = candidate.enabled ? "block" : "unblock";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${getFullName(candidate)}?`,
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      if (candidate.enabled) {
        await candidateService.blockCandidate(candidate.candidateId);
        setSuccess("Candidate blocked successfully.");
      } else {
        await candidateService.unblockCandidate(candidate.candidateId);
        setSuccess("Candidate unblocked successfully.");
      }

      await fetchCandidates();

      if (selectedCandidate?.candidateId === candidate.candidateId) {
        const updatedCandidate = await candidateService.getCandidateForAdmin(
          candidate.candidateId,
        );

        setSelectedCandidate(updatedCandidate);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Unable to ${action} candidate. Please try again.`,
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (candidate) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${getFullName(candidate)}? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      await candidateService.deleteCandidateForAdmin(candidate.candidateId);

      setCandidates((previous) =>
        previous.filter((item) => item.candidateId !== candidate.candidateId),
      );

      if (selectedCandidate?.candidateId === candidate.candidateId) {
        setSelectedCandidate(null);
      }

      setSuccess("Candidate deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete candidate. The candidate may have existing applications.",
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleViewCandidate = async (candidateId) => {
    try {
      setError("");

      const data = await candidateService.getCandidateForAdmin(candidateId);

      setSelectedCandidate(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load candidate details.",
      );
    }
  };

  return (
    <div className="container dashboard-container py-4">
      {/* Page Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="page-title">Manage Candidates</h2>
          <p className="page-subtitle mb-0">
            View candidate profiles and manage account access.
          </p>
        </div>

        <button
          className="btn btn-outline-secondary"
          onClick={fetchCandidates}
          disabled={loading || actionLoading}
        >
          <i className="bi bi-arrow-clockwise me-2"></i>
          Refresh
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError("")}
          ></button>
        </div>
      )}

      {success && (
        <div className="alert alert-success alert-dismissible fade show">
          {success}
          <button
            type="button"
            className="btn-close"
            onClick={() => setSuccess("")}
          ></button>
        </div>
      )}

      {/* Statistics */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="rounded-3 bg-light p-3">
                <i className="bi bi-people-fill fs-3 text-primary"></i>
              </div>
              <div>
                <p className="text-muted mb-1">Total Candidates</p>
                <h3 className="fw-bold mb-0">{candidates.length}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="rounded-3 bg-light p-3">
                <i className="bi bi-person-check-fill fs-3 text-success"></i>
              </div>
              <div>
                <p className="text-muted mb-1">Active Candidates</p>
                <h3 className="fw-bold mb-0">{activeCount}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="rounded-3 bg-light p-3">
                <i className="bi bi-person-x-fill fs-3 text-danger"></i>
              </div>
              <div>
                <p className="text-muted mb-1">Blocked Candidates</p>
                <h3 className="fw-bold mb-0">{blockedCount}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Candidate Directory */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <h5 className="fw-bold mb-1">Candidate Directory</h5>
              <p className="text-muted small mb-0">
                {filteredCandidates.length} candidate(s) found
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <div className="input-group" style={{ minWidth: "230px" }}>
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search candidates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select
                className="form-select"
                style={{ minWidth: "145px" }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="BLOCKED">Blocked</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success"></div>
              <p className="text-muted mt-3 mb-0">Loading candidates...</p>
            </div>
          ) : filteredCandidates.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-people display-4 text-muted"></i>
              <h5 className="mt-3">No candidates found</h5>
              <p className="text-muted mb-0">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Contact</th>
                    <th>Experience</th>
                    <th>Applications</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCandidates.map((candidate) => (
                    <tr key={candidate.candidateId}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <div
                            className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                            style={{
                              width: "42px",
                              height: "42px",
                              backgroundColor: "#edf1eb",
                              color: "#354f40",
                              flexShrink: 0,
                            }}
                          >
                            {getInitials(candidate)}
                          </div>

                          <div>
                            <div className="fw-semibold">
                              {getFullName(candidate)}
                            </div>
                            <small className="text-muted">
                              ID: {candidate.candidateId}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div>{candidate.email}</div>
                        <small className="text-muted">
                          {candidate.phoneNumber || "No phone number"}
                        </small>
                      </td>

                      <td>
                        {candidate.experience != null
                          ? `${candidate.experience} years`
                          : "Not specified"}
                      </td>

                      <td>{candidate.applicationCount ?? 0}</td>

                      <td>
                        {candidate.enabled ? (
                          <span className="badge rounded-pill bg-success-subtle text-success">
                            Active
                          </span>
                        ) : (
                          <span className="badge rounded-pill bg-danger-subtle text-danger">
                            Blocked
                          </span>
                        )}
                      </td>

                      <td>
                        <div className="d-flex justify-content-end gap-2">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            title="View profile"
                            onClick={() =>
                              handleViewCandidate(candidate.candidateId)
                            }
                          >
                            <i className="bi bi-eye"></i>
                          </button>

                          <button
                            className={`btn btn-sm ${
                              candidate.enabled
                                ? "btn-outline-warning"
                                : "btn-outline-success"
                            }`}
                            title={
                              candidate.enabled
                                ? "Block candidate"
                                : "Unblock candidate"
                            }
                            disabled={actionLoading}
                            onClick={() => handleStatusChange(candidate)}
                          >
                            <i
                              className={`bi ${
                                candidate.enabled
                                  ? "bi-person-lock"
                                  : "bi-person-check"
                              }`}
                            ></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            title="Delete candidate"
                            disabled={actionLoading}
                            onClick={() => handleDelete(candidate)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Candidate Details Modal */}
      {selectedCandidate && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <div>
                  <h5 className="modal-title fw-bold">Candidate Profile</h5>
                  <small className="text-muted">
                    Candidate ID: {selectedCandidate.candidateId}
                  </small>
                </div>

                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedCandidate(null)}
                ></button>
              </div>

              <div className="modal-body p-4">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center fw-bold fs-4"
                    style={{
                      width: "64px",
                      height: "64px",
                      backgroundColor: "#edf1eb",
                      color: "#354f40",
                    }}
                  >
                    {getInitials(selectedCandidate)}
                  </div>

                  <div>
                    <h5 className="fw-bold mb-1">
                      {getFullName(selectedCandidate)}
                    </h5>

                    <div className="text-muted">
                      {selectedCandidate.currentDesignation || "Candidate"}
                    </div>

                    <span
                      className={`badge mt-2 ${
                        selectedCandidate.enabled
                          ? "bg-success-subtle text-success"
                          : "bg-danger-subtle text-danger"
                      }`}
                    >
                      {selectedCandidate.enabled ? "Active" : "Blocked"}
                    </span>
                  </div>
                </div>

                <h6 className="fw-bold mb-3">Personal Information</h6>

                <div className="row g-3 mb-4">
                  <Detail label="Email" value={selectedCandidate.email} />
                  <Detail label="Phone" value={selectedCandidate.phoneNumber} />
                  <Detail
                    label="Date of Birth"
                    value={selectedCandidate.dateOfBirth}
                  />
                  <Detail label="Gender" value={selectedCandidate.gender} />
                  <Detail
                    label="Location"
                    value={[
                      selectedCandidate.city,
                      selectedCandidate.state,
                      selectedCandidate.country,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  />
                  <Detail label="Address" value={selectedCandidate.address} />
                  <Detail label="Pincode" value={selectedCandidate.pincode} />
                </div>

                <h6 className="fw-bold mb-3">Professional Information</h6>

                <div className="row g-3 mb-4">
                  <Detail
                    label="Experience"
                    value={
                      selectedCandidate.experience != null
                        ? `${selectedCandidate.experience} years`
                        : ""
                    }
                  />
                  <Detail
                    label="Current Company"
                    value={selectedCandidate.currentCompany}
                  />
                  <Detail
                    label="Current Designation"
                    value={selectedCandidate.currentDesignation}
                  />
                  <Detail
                    label="Highest Qualification"
                    value={selectedCandidate.highestQualification}
                  />
                  <Detail
                    label="Skills"
                    value={selectedCandidate.skills}
                    fullWidth
                  />
                </div>

                <h6 className="fw-bold mb-3">Online Profiles</h6>

                <div className="row g-3 mb-4">
                  <Detail
                    label="LinkedIn"
                    value={selectedCandidate.linkedinUrl}
                    link
                  />
                  <Detail
                    label="GitHub"
                    value={selectedCandidate.githubUrl}
                    link
                  />
                  <Detail
                    label="Portfolio"
                    value={selectedCandidate.portfolioUrl}
                    link
                  />
                  <Detail
                    label="Resume"
                    value={selectedCandidate.resumePath}
                    link
                  />
                </div>

                <div className="rounded-3 bg-light p-3">
                  <div className="text-muted small">Total Applications</div>
                  <h4 className="fw-bold mb-0">
                    {selectedCandidate.applicationCount ?? 0}
                  </h4>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className={`btn ${
                    selectedCandidate.enabled
                      ? "btn-outline-warning"
                      : "btn-outline-success"
                  }`}
                  disabled={actionLoading}
                  onClick={() => handleStatusChange(selectedCandidate)}
                >
                  {selectedCandidate.enabled
                    ? "Block Candidate"
                    : "Unblock Candidate"}
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedCandidate(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value, fullWidth = false, link = false }) {
  if (!value) return null;

  const isUrl = link && /^https?:\/\//i.test(value);

  return (
    <div className={fullWidth ? "col-12" : "col-md-6"}>
      <div className="small text-muted mb-1">{label}</div>

      {isUrl ? (
        <a href={value} target="_blank" rel="noopener noreferrer">
          {value}
        </a>
      ) : (
        <div className="fw-medium text-break">{value}</div>
      )}
    </div>
  );
}

export default ManageCandidates;
