import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { FiBookOpen, FiBriefcase, FiTrash2, FiEdit2, FiPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ManageContent = () => {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [skillsRes, projectsRes] = await Promise.all([
          api.get('/skills'),
          api.get('/projects')
        ]);
        setSkills(skillsRes.data.data || []);
        setProjects(projectsRes.data.data || []);
      } catch (error) {
        console.error("Failed to fetch content", error);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-8 px-6">
      <div className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Content Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Manage platform courses, skills, and projects.</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-pink-500/30 transition-all opacity-50 cursor-not-allowed" title="Coming soon">
          <FiPlus /> Add Content
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20 text-slate-400 animate-pulse">Loading content...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Skills Section */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-3">
              <FiBookOpen className="text-purple-500" />
              Platform Skills
            </h2>
            <div className="space-y-4">
              {skills.map(skill => (
                <div key={skill.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{skill.icon}</span>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white">{skill.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{skill.modules?.length || 0} Modules</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edit (Coming soon)"><FiEdit2 /></button>
                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete (Coming soon)"><FiTrash2 /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects Section */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-3">
              <FiBriefcase className="text-pink-500" />
              Platform Projects
            </h2>
            <div className="space-y-4">
              {projects.map(project => (
                <div key={project._id || project.title} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-white">{project.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Skill: {project.skill}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${project.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' : project.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400' : 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400'}`}>
                      {project.difficulty}
                    </span>
                    <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edit (Coming soon)"><FiEdit2 /></button>
                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete (Coming soon)"><FiTrash2 /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageContent;
