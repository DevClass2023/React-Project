import { useEffect, useState } from "react";
import "./AdminDashboardPage.css";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { DashboardData } from "../types/dashboard";
// import { getDashboardData } from "../api/dashboardApi"; // Currently workingon a backend for these project 

const PIE_COLORS = ["#1d4ed8", "#6b7280", "#e02424"];

const mockData: DashboardData = {
  totalAssets: 1260,
  assignments: 44,
  pendingApprovals: 10,
  departments: [
    { department: "IT", percentage: 34.4 },
    { department: "HR", percentage: 20.3 },
    { department: "DB", percentage: 20.3 },
    { department: "DB", percentage: 8.3 },
    { department: "IA", percentage: 10.3 },
    { department: "IC", percentage: 5.3 },
  ],
  approvalsSeries: [
    { x: 30, value: 4 },
    { x: 40, value: 6 },
    { x: 60, value: 8 },
    { x: 80, value: 7 },
    { x: 90, value: 9 },
  ],
  awaitingRepair: [
    { device: "Phone", issuedTo: "John Brown", status: "In Repair" },
    { device: "Laptop", issuedTo: "Michael Smith", status: "In Repair" },
    { device: "Printer", issuedTo: "Bruce Clark", status: "In Repair" },
  ],
  awaitingReturn: [
    { device: "Monitor", issuedTo: "Assigned", status: "Assigned" },
    { device: "LAP80", issuedTo: "David Wilson", status: "Assigned" },
  ],
};

const AdminDashboardPage = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        // const apiData = await getDashboardData();
        // setData(apiData);
        setData(mockData);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
        setData(mockData);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (!data) return null;

  const stats = [
    { label: "Total Assets", value: data.totalAssets.toLocaleString(), icon: "fas fa-boxes" },
    { label: "Assignments", value: data.assignments.toLocaleString(), icon: "fas fa-user-check" },
    {
      label: "Pending Approvals",
      value: data.pendingApprovals.toLocaleString(),
      icon: "fas fa-circle-check",
    },
  ];

  return (
    <div className="dashboard" aria-busy={loading} aria-live="polite">
      {loading && (
        <div className="dashboard-loading" role="status" aria-live="polite">
          Loading...
        </div>
      )}

      <section className="dashboard-row stats-row">
        {stats.map((s) => (
          <div key={s.label} className="card stat-card">
            <div className="stat-icon">
              <i className={s.icon} aria-hidden="true" />
            </div>
            <div className="stat-content">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="dashboard-row">
        <div className="card chart-card">
          <h3>Assets by Department</h3>
          <div className="chart-inner">
            <ResponsiveContainer width="100%" height={190}>
              <PieChart>
                <Pie
                  data={data.departments as unknown as Record<string, unknown>[]}
                  dataKey="percentage"
                  nameKey="department"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {data.departments.map((entry, index) => (
                    <Cell
                      key={entry.department}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-legend">
              <span>
                <span className="dot dot-it" aria-hidden="true" /> IT {data.departments[0].percentage}%
              </span>
              <span>
                <span className="dot dot-hr" aria-hidden="true" /> HR {data.departments[1].percentage}%
              </span>
              <span>
                <span className="dot dot-fin" aria-hidden="true" /> FIN {data.departments[2].percentage}%
              </span>
              <span>
                <span className="dot dot-fin" aria-hidden="true" /> IA {data.departments[4].percentage}%
              </span>
              <span>
                <span className="dot dot-fin" aria-hidden="true" /> IC {data.departments[5].percentage}%
              </span>
            </div>
          </div>
        </div>

        <div className="card chart-card">
          <h3>Approvals Center</h3>
          <div className="chart-inner">
            <ResponsiveContainer width="100%" height={190}>
              <LineChart data={data.approvalsSeries}>
                <XAxis dataKey="x" tick={{ fontSize: 11 }} />
                <YAxis hide />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="dashboard-row">
        <div className="card table-card">
          <h3>Awaiting Repair</h3>
          <table>
            <thead>
              <tr>
                <th>Device</th>
                <th>Issued To</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.awaitingRepair.map((row) => (
                <tr key={row.device + row.issuedTo}>
                  <td>{row.device}</td>
                  <td>{row.issuedTo}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card table-card">
          <h3>Awaiting Return</h3>
          <table>
            <thead>
              <tr>
                <th>Device</th>
                <th>Issued To</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.awaitingReturn.map((row) => (
                <tr key={row.device + row.issuedTo}>
                  <td>{row.device}</td>
                  <td>{row.issuedTo}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card qr-card">
          <h3>QR Scanner</h3>
          <div className="qr-box">
            <div className="qr-icon">
              <i className="fas fa-qrcode" aria-hidden="true" />
            </div>
            <div className="qr-label">QR Scanner</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;