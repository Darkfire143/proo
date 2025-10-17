import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, BookOpen, FileText, Upload, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const adminLinks = [
    { path: '/admin', icon: Home, label: 'Dashboard' },
    { path: '/admin/users', icon: Users, label: 'Manage Users' },
    { path: '/admin/assignments', icon: FileText, label: 'Assignments' },
    { path: '/admin/marks', icon: BookOpen, label: 'All Marks' },
  ];

  const teacherLinks = [
    { path: '/teacher', icon: Home, label: 'Dashboard' },
    { path: '/teacher/marks', icon: BookOpen, label: 'Marks Entry' },
    { path: '/teacher/assignments', icon: FileText, label: 'Assignments' },
    { path: '/teacher/submissions', icon: Upload, label: 'Submissions' },
  ];

  const studentLinks = [
    { path: '/student', icon: Home, label: 'Dashboard' },
    { path: '/student/assignments', icon: FileText, label: 'My Assignments' },
    { path: '/student/upload', icon: Upload, label: 'Upload Assignment' },
    { path: '/student/grades', icon: BookOpen, label: 'My Grades' },
  ];

  const links =
    user?.role === 'admin'
      ? adminLinks
      : user?.role === 'teacher'
      ? teacherLinks
      : studentLinks;

  return (
    <div className="h-screen w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-blue-400">EduManage</h1>
        <p className="text-sm text-slate-400 mt-1 capitalize">{user?.role} Portal</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(link.path)
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="mb-3 px-4">
          <p className="text-sm font-semibold text-slate-200">{user?.name}</p>
          <p className="text-xs text-slate-400">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-red-600 hover:text-white transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
