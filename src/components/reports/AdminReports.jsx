import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function AdminReports() {
  const [reports, setReports] = useState([]);

  async function fetchReports() {
    let response = await fetch("http://localhost:8080/api/v1/admin/reports");
    let responseObject = await response.json();
    setReports(responseObject.data || []);
  }

  async function updateStatus(reportId, status) {
    let response = await fetch(
      `http://localhost:8080/api/v1/admin/reports/${reportId}/status?status=${status}`,
      { method: "PUT" }
    );

    if (response.ok) {
      toast.success("Report status updated");
      fetchReports();
    } else {
      toast.error("Status not updated");
    }
  }

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Reports</h2>
          <p className="text-secondary mb-0">Review user reports and update their status.</p>
        </div>
        <span className="badge bg-dark px-3 py-2">{reports.length} reports</span>
      </div>

      {reports.length === 0 ? (
        <div className="alert alert-warning text-center">No reports found</div>
      ) : (
        <div className="row g-4">
          {reports.map((report) => (
            <div className="col-lg-6" key={report.reportId}>
              <div className="card shadow border-0 h-100">
                <div className="card-header bg-dark text-white d-flex justify-content-between">
                  <strong>{report.type}</strong>
                  <span className="badge bg-warning text-dark">{report.status}</span>
                </div>
                <div className="card-body">
                  <p>{report.description}</p>
                  <p className="mb-1"><strong>User:</strong> {report.user?.name}</p>
                  <p className="mb-1"><strong>Route:</strong> {report.route?.source} to {report.route?.destination}</p>
                  <p className="mb-3"><strong>Created:</strong> {report.createdAt}</p>

                  <select
                    className="form-select"
                    value={report.status}
                    onChange={(event) => updateStatus(report.reportId, event.target.value)}
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="VERIFIED">VERIFIED</option>
                    <option value="REJECTED">REJECTED</option>
                    <option value="RESOLVED">RESOLVED</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
