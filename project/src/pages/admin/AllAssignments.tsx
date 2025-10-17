import React, { useState, useEffect } from 'react';
import { FileText, Download } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';
import { toast } from 'react-toastify';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  teacher: { name: string };
  class: string;
  dueDate: string;
  submissions: number;
}

const AllAssignments: React.FC = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await api.get('/admin/assignments');
      setAssignments(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch assignments');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { header: 'Title', accessor: 'title' },
    { header: 'Description', accessor: 'description' },
    {
      header: 'Teacher',
      accessor: 'teacher',
      render: (value: any) => value?.name || 'N/A',
    },
    { header: 'Class', accessor: 'class' },
    {
      header: 'Due Date',
      accessor: 'dueDate',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      header: 'Submissions',
      accessor: 'submissions',
      render: (value: number) => (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
          {value}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: '_id',
      render: () => (
        <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600">
          <Download size={18} />
        </button>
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
        <h1 className="text-3xl font-bold text-slate-800">All Assignments</h1>
        <p className="text-slate-600 mt-1">View all assignments across the system</p>
      </div>

      <Card icon={<FileText size={20} />}>
        <Table columns={columns} data={assignments} />
      </Card>
    </div>
  );
};

export default AllAssignments;
