import React, { useState, useEffect } from 'react';
import { Users, FileText, BookOpen, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';
import api from '../../lib/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';

interface Stats {
  totalStudents: number;
  totalAssignments: number;
  pendingSubmissions: number;
  gradedSubmissions: number;
}

const TeacherDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    totalStudents: 0,
    totalAssignments: 0,
    pendingSubmissions: 0,
    gradedSubmissions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/teacher/stats');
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
      icon: <Users size={24} />,
      color: 'bg-blue-500',
    },
    {
      title: 'My Assignments',
      value: stats.totalAssignments,
      icon: <FileText size={24} />,
      color: 'bg-green-500',
    },
    {
      title: 'Pending Grading',
      value: stats.pendingSubmissions,
      icon: <BookOpen size={24} />,
      color: 'bg-orange-500',
    },
    {
      title: 'Graded',
      value: stats.gradedSubmissions,
      icon: <CheckCircle size={24} />,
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
        <h1 className="text-3xl font-bold text-slate-800">Teacher Dashboard</h1>
        <p className="text-slate-600 mt-1">Manage your classes and assignments</p>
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
        <Card title="Quick Actions" icon={<FileText size={20} />}>
          <div className="space-y-3">
            <a
              href="/teacher/marks"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">Enter Marks</h3>
              <p className="text-sm text-slate-600 mt-1">Grade student submissions</p>
            </a>
            <a
              href="/teacher/assignments"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">Manage Assignments</h3>
              <p className="text-sm text-slate-600 mt-1">Create and manage assignments</p>
            </a>
            <a
              href="/teacher/submissions"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">View Submissions</h3>
              <p className="text-sm text-slate-600 mt-1">Check student submissions</p>
            </a>
          </div>
        </Card>

        <Card title="Recent Submissions" icon={<BookOpen size={20} />}>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-slate-50">
              <p className="text-sm text-slate-600">No recent submissions</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TeacherDashboard;
