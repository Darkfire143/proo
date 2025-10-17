import React, { useState, useEffect } from 'react';
import { Users, FileText, BookOpen, GraduationCap } from 'lucide-react';
import Card from '../../components/Card';
import api from '../../lib/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';

interface Stats {
  totalStudents: number;
  totalTeachers: number;
  totalAssignments: number;
  totalSubmissions: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    totalStudents: 0,
    totalTeachers: 0,
    totalAssignments: 0,
    totalSubmissions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: <GraduationCap size={24} />,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Teachers',
      value: stats.totalTeachers,
      icon: <Users size={24} />,
      color: 'bg-green-500',
    },
    {
      title: 'Total Assignments',
      value: stats.totalAssignments,
      icon: <FileText size={24} />,
      color: 'bg-orange-500',
    },
    {
      title: 'Total Submissions',
      value: stats.totalSubmissions,
      icon: <BookOpen size={24} />,
      color: 'bg-purple-500',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
        <p className="text-slate-600 mt-1">Welcome back! Here's an overview of your portal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">{card.title}</p>
                <p className="text-3xl font-bold text-slate-800">{card.value}</p>
              </div>
              <div className={`${card.color} p-4 rounded-xl text-white`}>
                {card.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Quick Actions" icon={<Users size={20} />}>
          <div className="space-y-3">
            <a
              href="/admin/users"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">Manage Users</h3>
              <p className="text-sm text-slate-600 mt-1">View, edit, or remove users</p>
            </a>
            <a
              href="/admin/assignments"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">View Assignments</h3>
              <p className="text-sm text-slate-600 mt-1">Monitor all assignments and submissions</p>
            </a>
            <a
              href="/admin/marks"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">View All Marks</h3>
              <p className="text-sm text-slate-600 mt-1">Check student performance</p>
            </a>
          </div>
        </Card>

        <Card title="Recent Activity" icon={<BookOpen size={20} />}>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-slate-50">
              <p className="text-sm text-slate-600">No recent activity to display</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
