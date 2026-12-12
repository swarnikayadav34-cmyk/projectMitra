import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import StudentCard from '../components/cards/StudentCard';
import SearchBar from '../components/common/SearchBar';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ConnectStudentModal from '../components/modals/ConnectStudentModal';
import { studentService } from '../api/studentService';

import { Users, Sparkles, Filter, RotateCcw } from 'lucide-react';

export const FindTeammatesPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [connectingStudent, setConnectingStudent] = useState(null);

  const popularSkills = [
    'All',
    'React',
    'Python',
    'FastAPI',
    'PyTorch',
    'Solidity',
    'Node.js',
    'Tailwind CSS',
    'UI/UX Design',
    'C++',
    'Docker'
  ];

  const academicYears = ['All', '1st Year', '2nd Year', '3rd Year', '4th Year'];

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await studentService.getStudents({
        search: search.trim() || undefined,
        skill: selectedSkill !== 'All' ? selectedSkill : undefined,
        academicYear: selectedYear !== 'All' ? selectedYear : undefined
      });
      setStudents(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [search, selectedSkill, selectedYear]);

  const handleReset = () => {
    setSearch('');
    setSelectedSkill('All');
    setSelectedYear('All');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Find Student Teammates
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Connect directly with fellow students across top engineering campuses based on verified skills and project match ratings.
              </p>
            </div>
          </div>

          {/* Search & Quick Filters Bar */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
            <div className="max-w-2xl">
              <SearchBar
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by student name, college, branch, or technical skills..."
                onClear={() => setSearch('')}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              {/* Skill pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
                  Skill:
                </span>
                {popularSkills.slice(0, 8).map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                      selectedSkill === skill
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>

              {/* Year Selector */}
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">Year:</span>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {academicYears.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>

                {(selectedSkill !== 'All' || selectedYear !== 'All' || search) && (
                  <button
                    onClick={handleReset}
                    className="p-1 text-slate-400 hover:text-indigo-600 transition-colors ml-1"
                    title="Reset filters"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span>
                Found <strong className="text-slate-900">{students.length}</strong> available students
              </span>
            </div>

            {loading ? (
              <LoadingSpinner size="lg" text="Discovering student profiles..." />
            ) : students.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs space-y-3">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  No students found matching your criteria
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try clearing your search query or choosing a broader skill filter.
                </p>
                <div className="pt-2">
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Clear Search & Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {students.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    onConnect={(std) => setConnectingStudent(std)}
                  />
                ))}
              </div>
            )}
          </div>

        </main>
      </div>

      <ConnectStudentModal
        isOpen={!!connectingStudent}
        onClose={() => setConnectingStudent(null)}
        student={connectingStudent}
      />
    </div>
  );
};

export default FindTeammatesPage;
