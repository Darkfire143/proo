import React, { useState, useEffect } from 'react';
import { FileText, Plus, Trash2, Edit } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';
import { toast } from 'react-toastify';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  class: string;
  dueDate: string;
  totalMarks: number;
  submissions: number;
}

const Assignments: React.FC = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [createModal, setCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    class: '',
    dueDate: '',
    totalMarks: 100,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await api.get('/teacher/assignments');
      setAssignments(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch assignments');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!formData.title || !formData.class || !formData.dueDate) {
      toast.error('Please fill all required fields');
      return;
    }

    setSaving(true);
    try {
      await api.post('/teacher/assignments', formData);
      toast.success('Assignment created successfully');
      setCreateModal(false);
      setFormData({ title: '', description: '', class: '', dueDate: '', totalMarks: 100 });
      fetchAssignments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create assignment');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this assignment?')) return;

    try {
      await api.delete(`/teacher/assignments/${id}`);
      toast.success('Assignment deleted successfully');
      setAssignments(assignments.filter((a) => a._id !== id));
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete assignment');
    }
  };

  const columns = [
    { header: 'Title', accessor: 'title' },
    {
      header: 'Description',
      accessor: 'description',
      render: (value: string) =>
        value ? value.substring(0, 50) + (value.length > 50 ? '...' : '') : '-',
    },
    { header: 'Class', accessor: 'class' },
    {
      header: 'Due Date',
      accessor: 'dueDate',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    { header: 'Total Marks', accessor: 'totalMarks' },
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
      render: (value: string) => (
        <div className="flex gap-2">
          <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600">
            <Edit size={18} />
          </button>
          <button
            onClick={() => handleDelete(value)}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-600"
          >
            <Trash2 size={18} />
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Assignments</h1>
          <p className="text-slate-600 mt-1">Create and manage your assignments</p>
        </div>
        <button
          onClick={() => setCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Create Assignment
        </button>
      </div>

      <Card icon={<FileText size={20} />}>
        <Table columns={columns} data={assignments} />
      </Card>

      <Modal
        isOpen={createModal}
        onClose={() => setCreateModal(false)}
        title="Create New Assignment"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter assignment title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter assignment description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Class <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.class}
                onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 10A"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Total Marks
              </label>
              <input
                type="number"
                value={formData.totalMarks}
                onChange={(e) =>
                  setFormData({ ...formData, totalMarks: parseInt(e.target.value) || 100 })
                }
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Due Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <button
              onClick={() => setCreateModal(false)}
              className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400"
            >
              {saving ? <LoadingSpinner size="sm" /> : 'Create Assignment'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Assignments;
