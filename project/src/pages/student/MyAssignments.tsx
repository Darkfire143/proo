import React, { useState, useEffect } from 'react';
import { FileText, Calendar, AlertCircle } from 'lucide-react';
import Card from '../../components/Card';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';
import { toast } from 'react-toastify';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  teacher: { name: string };
  dueDate: string;
  totalMarks: number;
  isSubmitted: boolean;
  fileUrl?: string;
}

const MyAssignments: React.FC = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await api.get('/student/assignments');
      setAssignments(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch assignments');
    } finally {
      setLoading(false);
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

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
        <h1 className="text-3xl font-bold text-slate-800">My Assignments</h1>
        <p className="text-slate-600 mt-1">View all your assignments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {assignments.length === 0 ? (
          <Card className="col-span-2">
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-600">No assignments available</p>
            </div>
          </Card>
        ) : (
          assignments.map((assignment) => (
            <Card key={assignment._id} className="hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-800">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      By {assignment.teacher.name}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      assignment.isSubmitted
                        ? 'bg-green-100 text-green-700'
                        : isOverdue(assignment.dueDate)
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {assignment.isSubmitted
                      ? 'Submitted'
                      : isOverdue(assignment.dueDate)
                      ? 'Overdue'
                      : 'Pending'}
                  </div>
                </div>

                <p className="text-slate-700">{assignment.description}</p>

                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText size={16} />
                    <span>{assignment.totalMarks} marks</span>
                  </div>
                </div>

                {!assignment.isSubmitted && isOverdue(assignment.dueDate) && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg">
                    <AlertCircle size={18} className="text-red-600" />
                    <p className="text-sm text-red-700">This assignment is overdue!</p>
                  </div>
                )}

                {assignment.fileUrl && (
                  <div className="pt-3 border-t border-slate-200">
                    <a
                      href={assignment.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Download Assignment File
                    </a>
                  </div>
                )}

                {!assignment.isSubmitted && (
                  <a
                    href="/student/upload"
                    className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Submit Assignment
                  </a>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default MyAssignments;
