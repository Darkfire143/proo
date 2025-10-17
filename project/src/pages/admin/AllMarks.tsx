import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';
import { toast } from 'react-toastify';

interface Mark {
  _id: string;
  student: { name: string; email: string };
  assignment: { title: string };
  marks: number;
  totalMarks: number;
  feedback: string;
  gradedBy: { name: string };
}

const AllMarks: React.FC = () => {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMarks();
  }, []);

  const fetchMarks = async () => {
    try {
      const response = await api.get('/admin/marks');
      setMarks(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch marks');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      header: 'Student',
      accessor: 'student',
      render: (value: any) => (
        <div>
          <p className="font-medium text-slate-800">{value?.name}</p>
          <p className="text-xs text-slate-500">{value?.email}</p>
        </div>
      ),
    },
    {
      header: 'Assignment',
      accessor: 'assignment',
      render: (value: any) => value?.title || 'N/A',
    },
    {
      header: 'Score',
      accessor: 'marks',
      render: (value: number, row: Mark) => {
        const percentage = (value / row.totalMarks) * 100;
        const color =
          percentage >= 75
            ? 'bg-green-100 text-green-700'
            : percentage >= 50
            ? 'bg-yellow-100 text-yellow-700'
            : 'bg-red-100 text-red-700';

        return (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
            {value} / {row.totalMarks}
          </span>
        );
      },
    },
    {
      header: 'Percentage',
      accessor: 'marks',
      render: (value: number, row: Mark) => {
        const percentage = ((value / row.totalMarks) * 100).toFixed(1);
        return <span className="font-semibold">{percentage}%</span>;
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
          {value ? value.substring(0, 50) + (value.length > 50 ? '...' : '') : '-'}
        </span>
      ),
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
        <h1 className="text-3xl font-bold text-slate-800">All Marks</h1>
        <p className="text-slate-600 mt-1">View all student marks and performance</p>
      </div>

      <Card icon={<BookOpen size={20} />}>
        <Table columns={columns} data={marks} />
      </Card>
    </div>
  );
};

export default AllMarks;
