import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';
import AssignmentItem from '../components/AssignmentItem';
import toast from 'react-hot-toast';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#10b981'];

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [upcoming, setUpcoming] = useState([]);
  const [gpa, setGpa] = useState(null);
  const [recentNotifs, setRecentNotifs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      const [statsRes, gpaRes, notifRes] = await Promise.all([
        axiosInstance.get('/assignments/stats'),
        axiosInstance.get('/grades/gpa'),
        axiosInstance.get('/notifications'),
      ]);
      setStats(statsRes.data.stats);
      setUpcoming(statsRes.data.upcomingAssignments);
      setGpa(gpaRes.data.gpa);
      setRecentNotifs(notifRes.data.notifications.slice(0, 4));
    } catch {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleToggle = async (assignment) => {
    try {
      const newStatus = assignment.status === 'completed' ? 'pending' : 'completed';
      await axiosInstance.put(`/assignments/${assignment._id}`, { status: newStatus });
      toast.success(`Marked as ${newStatus}`);
      fetchAll();
    } catch {
      toast.error('Failed to update assignment');
    }
  };

  const pieData = stats
    ? [
        { name: 'Completed', value: stats.completedAssignments },
        { name: 'Pending', value: stats.pendingAssignments },
      ]
    : [];

  const getGradeStanding = (g) => {
    if (!g || g.count === 0) return { label: 'No grades yet', color: 'var(--text-muted)' };
    if (g.gpa >= 3.7) return { label: "Dean's List 🌟", color: '#10b981' };
    if (g.gpa >= 3.0) return { label: 'Good Standing ✅', color: '#3b82f6' };
    if (g.gpa >= 2.0) return { label: 'Satisfactory 📘', color: '#f59e0b' };
    return { label: 'At Risk ⚠️', color: '#ef4444' };
  };

  const standing = getGradeStanding(gpa);

  const timeAgo = (date) => {
    const diff = (Date.now() - new Date(date)) / 1000;
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Good {getGreeting()}, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="page-subtitle">Here&apos;s your academic overview</p>
        </div>
        <Link to="/courses" className="btn-primary">+ Add Course</Link>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <StatsCard icon="🎓" label="Total Courses"     value={stats?.totalCourses ?? 0}       color="#6366f1" />
        <StatsCard icon="📝" label="Total Assignments" value={stats?.totalAssignments ?? 0}    color="#3b82f6" />
        <StatsCard icon="✅" label="Completed"         value={stats?.completedAssignments ?? 0} color="#10b981" />
        <StatsCard icon="⏳" label="Pending"           value={stats?.pendingAssignments ?? 0}  color="#f59e0b" />
      </div>

      {/* Row 1: Charts + Upcoming */}
      <div className="dashboard-grid">
        {/* Pie Chart */}
        <div className="card">
          <h2 className="card-title">Assignment Overview</h2>
          {stats?.totalAssignments > 0 ? (
            <>
              <div className="completion-rate-badge">
                <span className="completion-pct">{stats.completionRate}%</span>
                <span>Overall Completion</span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </>
          ) : (
            <div className="empty-chart">
              <p>No assignments yet.</p>
              <Link to="/assignments" className="auth-link">Add your first assignment →</Link>
            </div>
          )}
        </div>

        {/* Upcoming Assignments */}
        <div className="card">
          <h2 className="card-title">Upcoming Deadlines 🔔</h2>
          {upcoming.length > 0 ? (
            <div className="upcoming-list">
              {upcoming.map((a) => (
                <AssignmentItem
                  key={a._id}
                  assignment={a}
                  onToggle={handleToggle}
                  onEdit={() => {}}
                  onDelete={() => {}}
                />
              ))}
              <Link to="/assignments" className="view-all-link">View all assignments →</Link>
            </div>
          ) : (
            <div className="empty-state-sm">
              <p>🎉 No upcoming deadlines!</p>
            </div>
          )}
        </div>
      </div>

      {/* Row 2: GPA + Notifications */}
      <div className="dashboard-grid" style={{ marginTop: 20 }}>
        {/* GPA Card */}
        <div className="card">
          <h2 className="card-title">GPA Summary 🏆</h2>
          {gpa && gpa.count > 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              {/* Mini ring */}
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: `conic-gradient(#6366f1 ${Math.round((gpa.gpa / 4) * 100)}%, var(--bg-overlay) 0%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', flexShrink: 0,
              }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '50%',
                  background: 'var(--bg-elevated)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'absolute',
                }}>
                  <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>
                    {gpa.gpa.toFixed(1)}
                  </span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>Cumulative GPA</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>
                  {gpa.gpa.toFixed(2)} / 4.00
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: standing.color }}>{standing.label}</span>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                  {gpa.count} courses · {gpa.totalCredits} credits
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-chart">
              <p>No grades recorded yet.</p>
              <Link to="/grades" className="auth-link">Add your first grade →</Link>
            </div>
          )}
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <Link to="/grades" style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>
              View all grades →
            </Link>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="card">
          <h2 className="card-title">Recent Notifications 🔔</h2>
          {recentNotifs.length > 0 ? (
            <div>
              {recentNotifs.map((n) => (
                <div key={n._id} className="activity-item">
                  <div className="activity-icon" style={{ background: 'var(--accent-glow)' }}>
                    {n.type === 'deadline' ? '⏰' : n.type === 'grade' ? '🏆' : n.type === 'reminder' ? '🔔' : '💡'}
                  </div>
                  <div>
                    <div className="activity-text">{n.message}</div>
                    <div className="activity-time">{timeAgo(n.createdAt)}</div>
                  </div>
                  {!n.isRead && (
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, marginTop: 6 }} />
                  )}
                </div>
              ))}
              <Link to="/notifications" className="view-all-link" style={{ display: 'block', marginTop: 12 }}>
                View all notifications →
              </Link>
            </div>
          ) : (
            <div className="empty-state-sm"><p>🎉 No new notifications!</p></div>
          )}
        </div>
      </div>
    </div>
  );
};

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Morning';
  if (h < 18) return 'Afternoon';
  return 'Evening';
};

export default Dashboard;
