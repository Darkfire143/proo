import React, { useState, useEffect } from 'react';
import { BookOpen, TrendingUp, Award } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';
import { toast } from 'react-toastify';

interface Grade {
  _id: string;
  assignment: { title: string; totalMarks: number };
  marks: number;
  feedback: string;
  gradedBy: { name: string };
  gradedAt: string;
}

const MyGrades: React.FC = () => {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    averageGrade: 0,
    highestGrade: 0,
    totalGraded: 0,
  });

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    try {
      const response = await api.get('/student/grades');
      setGrades(response.data);

      if (response.data.length > 0) {
        const percentages = response.data.map(
          (g: Grade) => (g.marks / g.assignment.totalMarks) * 100
        );
        const avg = percentages.reduce((a: number, b: number) => a + b, 0) / percentages.length;
        const highest = Math.max(...percentages);

        setStats({
          averageGrade: Math.round(avg),
          highestGrade: Math.round(highest),
          totalGraded: response.data.length,
        });
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch grades');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      header: 'Assignment',
      accessor: 'assignment',
      render: (value: any) => (
        <div>
          <p className="font-medium text-slate-800">{value?.title}</p>
          <p className="text-xs text-slate-500">Total: {value?.totalMarks} marks</p>
        </div>
      ),
    },
    {
      header: 'Score',
      accessor: 'marks',
      render: (value: number, row: Grade) => {
        const percentage = (value / row.assignment.totalMarks) * 100;
        const color =
          percentage >= 75
            ? 'bg-green-100 text-green-700'
            : percentage >= 50
            ? 'bg-yellow-100 text-yellow-700'
            : 'bg-red-100 text-red-700';

        return (
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
              {value} / {row.assignment.totalMarks}
            </span>
            <span className="text-sm font-semibold text-slate-600">
              ({percentage.toFixed(1)}%)
            </span>
          </div>
        );
      },
    },
    {
      header: 'Grade',
      accessor: 'marks',
      render: (value: number, row: Grade) => {
        const percentage = (value / row.assignment.totalMarks) * 100;
        let grade = 'F';
        let color = 'text-red-600';

        if (percentage >= 90) {
          grade = 'A+';
          color = 'text-green-600';
        } else if (percentage >= 80) {
          grade = 'A';
          color = 'text-green-600';
        } else if (percentage >= 70) {
          grade = 'B';
          color = 'text-blue-600';
        } else if (percentage >= 60) {
          grade = 'C';
          color = 'text-yellow-600';
        } else if (percentage >= 50) {
          grade = 'D';
          color = 'text-orange-600';
        }

        return <span className={`text-lg font-bold ${color}`}>{grade}</span>;
      },
    },
    {
      header: 'Graded By',
      accessor: 'gradedBy',
      render: (value: any) => value?.name || 'N/A',
    },
    {
      header: 'Feedback',
      accessor: 'feedback',
      render: (value: string) => (
        <span className="text-sm text-slate-600">
          {value ? value.substring(0, 50) + (value.length > 50 ? '...' : '') : 'No feedback'}
        </span>
      ),
    },
    {
      header: 'Date',
      accessor: 'gradedAt',
      render: (value: string) => new Date(value).toLocaleDateString(),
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
        <h1 className="text-3xl font-bold text-slate-800">My Grades</h1>
        <p className="text-slate-600 mt-1">Track your academic performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Average Grade</p>
              <p className="text-3xl font-bold text-slate-800">{stats.averageGrade}%</p>
            </div>
            <div className="bg-blue-500 p-4 rounded-xl text-white">
              <BookOpen size={24} />
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Highest Grade</p>
              <p className="text-3xl font-bold text-slate-800">{stats.highestGrade}%</p>
            </div>
            <div className="bg-green-500 p-4 rounded-xl text-white">
              <Award size={24} />
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Graded</p>
              <p className="text-3xl font-bold text-slate-800">{stats.totalGraded}</p>
            </div>
            <div className="bg-purple-500 p-4 rounded-xl text-white">
              <TrendingUp size={24} />
            </div>
          </div>
        </Card>
      </div>

      <Card icon={<BookOpen size={20} />}>
        <Table columns={columns} data={grades} />
      </Card>
    </div>
  );
};

export default MyGrades;
