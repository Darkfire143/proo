import React, { useState, useEffect } from 'react';
import { FileText, BookOpen, Upload, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';
import api from '../../lib/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';

interface Stats {
  totalAssignments: number;
  submittedAssignments: number;
  pendingAssignments: number;
  averageGrade: number;
}

const StudentDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    totalAssignments: 0,
    submittedAssignments: 0,
    pendingAssignments: 0,
    averageGrade: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/student/stats');
      setStats(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Assignments',
      value: stats.totalAssignments,
      icon: <FileText size={24} />,
      color: 'bg-blue-500',
    },
    {
      title: 'Submitted',
      value: stats.submittedAssignments,
      icon: <CheckCircle size={24} />,
      color: 'bg-green-500',
    },
    {
      title: 'Pending',
      value: stats.pendingAssignments,
      icon: <Upload size={24} />,
      color: 'bg-orange-500',
    },
    {
      title: 'Average Grade',
      value: `${stats.averageGrade}%`,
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
        <h1 className="text-3xl font-bold text-slate-800">Student Dashboard</h1>
        <p className="text-slate-600 mt-1">Track your assignments and grades</p>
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
              href="/student/assignments"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">View Assignments</h3>
              <p className="text-sm text-slate-600 mt-1">Check all available assignments</p>
            </a>
            <a
              href="/student/upload"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">Upload Assignment</h3>
              <p className="text-sm text-slate-600 mt-1">Submit your completed work</p>
            </a>
            <a
              href="/student/grades"
              className="block p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-800">View Grades</h3>
              <p className="text-sm text-slate-600 mt-1">Check your performance</p>
            </a>
          </div>
        </Card>

        <Card title="Upcoming Deadlines" icon={<BookOpen size={20} />}>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-slate-50">
              <p className="text-sm text-slate-600">No upcoming deadlines</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;
