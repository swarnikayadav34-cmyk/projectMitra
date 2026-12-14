import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import SkillBadge from '../components/common/SkillBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { studentService } from '../api/studentService';

import { 
  User, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Sparkles, 
  Edit3, 
  Save, 
  X, 
  Plus, 
  CheckCircle2, 
  FolderGit2,
  Award
} from 'lucide-react';
import { Github, Linkedin } from '../components/common/Icons';

export const ProfilePage = () => {
  const { user, updateUserProfile } = useAuth();
  const { showToast } = useNotifications();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    collegeName: '',
    branch: '',
    academicYear: '',
    about: '',
    githubUrl: '',
    linkedinUrl: '',
    technicalSkills: [],
    interests: []
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        collegeName: user.collegeName || '',
        branch: user.branch || '',
        academicYear: user.academicYear || '',
        about: user.about || '',
        githubUrl: user.githubUrl || '',
        linkedinUrl: user.linkedinUrl || '',
        technicalSkills: user.technicalSkills || [],
        interests: user.interests || []
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !formData.technicalSkills.includes(newSkill.trim())) {
      setFormData((prev) => ({
        ...prev,
        technicalSkills: [...prev.technicalSkills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      technicalSkills: prev.technicalSkills.filter((s) => s !== skillToRemove)
    }));
  };

  const handleAddInterest = (e) => {
    e.preventDefault();
    if (newInterest.trim() && !formData.interests.includes(newInterest.trim())) {
      setFormData((prev) => ({
        ...prev,
        interests: [...prev.interests, newInterest.trim()]
      }));
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (interestToRemove) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.filter((i) => i !== interestToRemove)
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await studentService.updateProfile(user.id, formData);
      updateUserProfile(updated);
      showToast('Profile updated successfully!', 'success');
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      showToast('Failed to update profile. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">
          
          {/* Top Banner Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            {/* Gradient Header Cover */}
            <div className="h-32 bg-gradient-to-r from-indigo-700 via-indigo-800 to-purple-800 relative">
              <div className="absolute right-6 top-6 flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                  {user?.status || 'Open to Collaborate'}
                </span>
              </div>
            </div>

            {/* Profile Bar */}
            <div className="px-6 pb-6 pt-0 sm:flex sm:items-end sm:justify-between relative">
              <div className="sm:flex sm:items-end sm:space-x-5">
                <div className="-mt-16 relative">
                  console.log("Current User Data:", user);
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                    alt={user?.fullName}
                    className="w-28 h-28 rounded-3xl object-cover border-4 border-white shadow-md bg-white"
                  />
                  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
                </div>

                <div className="mt-4 sm:mt-0 sm:pb-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      {user?.fullName}
                    </h1>
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                      {user?.matchScore || 95}% Match Affinity
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {user?.branch} • {user?.academicYear}
                  </p>
                  <p className="text-xs text-slate-600 font-semibold flex items-center gap-1.5 mt-1">
                    <GraduationCap className="w-4 h-4 text-indigo-600" />
                    <span>{user?.collegeName}</span>
                  </p>
                </div>
              </div>

              {/* Edit toggle button */}
              <div className="mt-5 sm:mt-0 flex gap-2">
                {!isEditing ? (
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shadow-xs transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Profile</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Form / View */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left 2 Cols: Main Bio and Skills */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* About Section */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  About Me & Engineering Focus
                </h3>
                {isEditing ? (
                  <textarea
                    rows={4}
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    placeholder="Share your passion, project interests, and what kind of teams you're looking for..."
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                  />
                ) : (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {user?.about || 'No description provided yet.'}
                  </p>
                )}
              </div>

              {/* Technical Skills */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Technical Skills
                  </h3>
                  <span className="text-xs text-slate-400">
                    {formData.technicalSkills.length} proficiencies
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {formData.technicalSkills.map((skill) => (
                    <SkillBadge
                      key={skill}
                      name={skill}
                      size="sm"
                      onRemove={isEditing ? handleRemoveSkill : undefined}
                    />
                  ))}
                </div>

                {isEditing && (
                  <form onSubmit={handleAddSkill} className="flex gap-2 pt-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add a new skill (e.g. Docker, PyTorch, GraphQL)..."
                      className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Interests & Domains */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Domain Interests
                  </h3>
                  <span className="text-xs text-slate-400">
                    {formData.interests.length} topics
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {formData.interests.map((interest) => (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100"
                    >
                      <span>{interest}</span>
                      {isEditing && (
                        <button
                          type="button"
                          onClick={() => handleRemoveInterest(interest)}
                          className="hover:text-rose-600 text-xs ml-0.5"
                        >
                          &times;
                        </button>
                      )}
                    </span>
                  ))}
                </div>

                {isEditing && (
                  <form onSubmit={handleAddInterest} className="flex gap-2 pt-2">
                    <input
                      type="text"
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      placeholder="Add an interest (e.g. EdTech, FinTech, Robotics)..."
                      className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Col: Academics, Links, and Stats */}
            <div className="space-y-6">
              
              {/* Academic & University Details */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Academic Verification
                </h3>

                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        College Name
                      </label>
                      <input
                        type="text"
                        name="collegeName"
                        value={formData.collegeName}
                        onChange={handleChange}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Branch
                      </label>
                      <input
                        type="text"
                        name="branch"
                        value={formData.branch}
                        onChange={handleChange}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Academic Year
                      </label>
                      <select
                        name="academicYear"
                        value={formData.academicYear}
                        onChange={handleChange}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                        <option value="Postgraduate / PhD">Postgraduate / PhD</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center gap-2 text-slate-700">
                      <GraduationCap className="w-4 h-4 text-slate-400" />
                      <span>{user?.collegeName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>{user?.branch}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>{user?.academicYear}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified Student Standing</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Social & Code Profiles */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Developer Links
                </h3>

                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        GitHub Profile URL
                      </label>
                      <input
                        type="url"
                        name="githubUrl"
                        value={formData.githubUrl}
                        onChange={handleChange}
                        placeholder="https://github.com/username"
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="url"
                        name="linkedinUrl"
                        value={formData.linkedinUrl}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/username"
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {user?.githubUrl && (
                      <a
                        href={user.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-xs text-slate-700 hover:text-slate-900 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Github className="w-4 h-4 text-slate-800" />
                          <span className="font-medium">GitHub Repository</span>
                        </div>
                        <span className="text-[10px] text-slate-400">View</span>
                      </a>
                    )}
                    {user?.linkedinUrl && (
                      <a
                        href={user.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-xs text-slate-700 hover:text-blue-600 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Linkedin className="w-4 h-4 text-blue-600" />
                          <span className="font-medium">LinkedIn Network</span>
                        </div>
                        <span className="text-[10px] text-slate-400">View</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default ProfilePage;
