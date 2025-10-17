import React, { useState, useEffect } from 'react';
import { BookOpen, Save } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';
import { toast } from 'react-toastify';

interface Submission {
  _id: string;
  student: { _id: string; name: string; email: string };
  assignment: { _id: string; title: string; totalMarks: number };
  submittedAt: string;
  marks?: number;
  feedback?: string;
}

const MarksEntry: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [gradeModal, setGradeModal] = useState<{
    isOpen: boolean;
    submission: Submission | null;
  }>({
    isOpen: false,
    submission: null,
  });
  const [gradeForm, setGradeForm] = useState({
    marks: 0,
    feedback: '',
  });
  const [saving, setSaving] = useState(false);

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

  const openGradeModal = (submission: Submission) => {
    setGradeModal({ isOpen: true, submission });
    setGradeForm({
      marks: submission.marks || 0,
      feedback: submission.feedback || '',
    });
  };

  const handleSaveGrade = async () => {
    if (!gradeModal.submission) return;

    if (gradeForm.marks > gradeModal.submission.assignment.totalMarks) {
      toast.error('Marks cannot exceed total marks');
      return;
    }

    setSaving(true);
    try {
      await api.post(`/teacher/submissions/${gradeModal.submission._id}/grade`, gradeForm);
      toast.success('Marks saved successfully');
      setGradeModal({ isOpen: false, submission: null });
      fetchSubmissions();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save marks');
    } finally {
      setSaving(false);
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
      header: 'Submitted',
      accessor: 'submittedAt',
      render: (value: string) => new Date(value).toLocaleDateString(),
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
      accessor: '_id',
      render: (_: any, row: Submission) => (
        <button
          onClick={() => openGradeModal(row)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          {row.marks !== undefined ? 'Edit Grade' : 'Grade'}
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
        <h1 className="text-3xl font-bold text-slate-800">Marks Entry</h1>
        <p className="text-slate-600 mt-1">Grade student submissions</p>
      </div>

      <Card icon={<BookOpen size={20} />}>
        <Table columns={columns} data={submissions} />
      </Card>

      <Modal
        isOpen={gradeModal.isOpen}
        onClose={() => setGradeModal({ isOpen: false, submission: null })}
        title="Enter Marks"
        size="md"
      >
        {gradeModal.submission && (
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">Student</p>
              <p className="font-semibold text-slate-800">
                {gradeModal.submission.student.name}
              </p>
              <p className="text-sm text-slate-600 mt-2">Assignment</p>
              <p className="font-semibold text-slate-800">
                {gradeModal.submission.assignment.title}
              </p>
              <p className="text-sm text-slate-600 mt-2">
                Total Marks: {gradeModal.submission.assignment.totalMarks}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Marks Obtained
              </label>
              <input
                type="number"
                min="0"
                max={gradeModal.submission.assignment.totalMarks}
                value={gradeForm.marks}
                onChange={(e) =>
                  setGradeForm({ ...gradeForm, marks: parseInt(e.target.value) || 0 })
                }
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Feedback
              </label>
              <textarea
                value={gradeForm.feedback}
                onChange={(e) => setGradeForm({ ...gradeForm, feedback: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter feedback for the student..."
              />
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setGradeModal({ isOpen: false, submission: null })}
                className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                disabled={saving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveGrade}
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400"
              >
                {saving ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <>
                    <Save size={18} />
                    Save Grade
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MarksEntry;
