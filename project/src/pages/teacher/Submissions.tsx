import React, { useState, useEffect } from 'react';
import { Upload, Download, Eye } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';
import { toast } from 'react-toastify';

interface Submission {
  _id: string;
  student: { name: string; email: string };
  assignment: { title: string };
  fileUrl: string;
  submittedAt: string;
  marks?: number;
}

const Submissions: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const response = await api.get('/teacher/submissions');
      setSubmissions(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch submissions');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (fileUrl: string, studentName: string) => {
    window.open(fileUrl, '_blank');
    toast.success(`Downloading ${studentName}'s submission`);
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
      header: 'Submitted',
      accessor: 'submittedAt',
      render: (value: string) => new Date(value).toLocaleString(),
    },
    {
      header: 'Status',
      accessor: 'marks',
      render: (value: number | undefined) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            value !== undefined
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {value !== undefined ? 'Graded' : 'Pending'}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: 'fileUrl',
      render: (value: string, row: Submission) => (
        <div className="flex gap-2">
          <button
            onClick={() => window.open(value, '_blank')}
            className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600"
            title="View"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={() => handleDownload(value, row.student.name)}
            className="p-2 hover:bg-green-50 rounded-lg transition-colors text-green-600"
            title="Download"
          >
            <Download size={18} />
          </button>
        </div>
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
        <h1 className="text-3xl font-bold text-slate-800">Student Submissions</h1>
        <p className="text-slate-600 mt-1">View and download student submissions</p>
      </div>

      <Card icon={<Upload size={20} />}>
        <Table columns={columns} data={submissions} />
      </Card>
    </div>
  );
};

export default Submissions;
