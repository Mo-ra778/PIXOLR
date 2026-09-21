import React, { useState } from 'react';
import {
  FolderKanban,
  PlusCircle,
  Clock,
  Layers,
  Copy,
  Trash2,
  ExternalLink,
  Search,
  AlertTriangle,
} from 'lucide-react';
import { SavedProject } from '../../types';

interface ProjectsPageProps {
  projects: SavedProject[];
  onOpenProject: (project: SavedProject) => void;
  onDuplicateProject: (project: SavedProject) => void;
  onDeleteProject: (projectId: string) => void;
  onNewProject: () => void;
  language: 'ar' | 'en';
  darkMode: boolean;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  onOpenProject,
  onDuplicateProject,
  onDeleteProject,
  onNewProject,
  language,
  darkMode,
}) => {
  const isAr = language === 'ar';
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(isAr ? 'ar-SA' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div id="pixelora-projects-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-[#6C4DFF] dark:text-[#2DD4BF]" />
            <span>{isAr ? 'المشاريع المحفوظة' : 'Saved Projects'}</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {isAr
              ? 'مشاريعك المحفوظة محليًا في المتصفح، يمكنك المتابعة عليها أو تصديرها في أي وقت'
              : 'Your browser-saved designs. Continue editing or export them anytime.'}
          </p>
        </div>

        <button
          id="projects-create-new-btn"
          onClick={onNewProject}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#6C4DFF] to-[#4B32C3] hover:opacity-95 shadow-xs transition-all active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isAr ? 'مشروع جديد' : 'New Project'}</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative w-full sm:w-80 mb-6">
        <Search className="w-4 h-4 absolute top-3.5 right-3.5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isAr ? 'ابحث في المشاريع...' : 'Search projects...'}
          className="w-full pl-4 pr-10 py-2.5 rounded-xl text-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:border-[#6C4DFF]"
        />
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-800/40">
          <FolderKanban className="w-12 h-12 text-gray-400 mx-auto mb-3 opacity-60" />
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-1">
            {isAr ? 'لا توجد مشاريع محفوظة' : 'No saved projects found'}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 max-w-sm mx-auto">
            {isAr
              ? 'ابدأ بإنشاء أول تصميم لك أو ارفع صورة وابدأ التعديل والحفظ فورًا'
              : 'Create a new design or upload an image to start editing.'}
          </p>
          <button
            onClick={onNewProject}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#6C4DFF] hover:bg-[#5A3EE0]"
          >
            {isAr ? 'إنشاء مشروع الآن' : 'Create Project Now'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700/80 bg-white dark:bg-gray-800/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              {/* Thumbnail */}
              <div
                onClick={() => onOpenProject(project)}
                className="aspect-16/10 w-full relative overflow-hidden bg-gray-100 dark:bg-gray-900 cursor-pointer"
              >
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-purple-50 dark:bg-gray-800 text-[#6C4DFF]">
                    <Layers className="w-10 h-10 opacity-40" />
                  </div>
                )}

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => onOpenProject(project)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#6C4DFF] hover:bg-[#5A3EE0] flex items-center gap-1.5 shadow-md transition-transform active:scale-95"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{isAr ? 'فتح في المحرر' : 'Open in Editor'}</span>
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3
                  onClick={() => onOpenProject(project)}
                  className="text-base font-bold text-gray-900 dark:text-white mb-2 truncate cursor-pointer hover:text-[#6C4DFF] dark:hover:text-[#2DD4BF]"
                >
                  {project.name}
                </h3>

                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{formatDate(project.updatedAt)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#23B5D3]" />
                    <span>
                      {project.width}x{project.height}
                    </span>
                  </span>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onOpenProject(project)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#6C4DFF] dark:text-[#2DD4BF] bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 transition-colors"
                    >
                      {isAr ? 'تعديل' : 'Edit'}
                    </button>
                    <button
                      onClick={() => onDuplicateProject(project)}
                      className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      title={isAr ? 'نسخ المشروع' : 'Duplicate'}
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  {deleteConfirmId === project.id ? (
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] text-[#FF6B8A] font-semibold">
                        {isAr ? 'تأكيد الحذف؟' : 'Delete?'}
                      </span>
                      <button
                        onClick={() => {
                          onDeleteProject(project.id);
                          setDeleteConfirmId(null);
                        }}
                        className="px-2 py-1 rounded-md text-[11px] font-bold text-white bg-[#FF6B8A] hover:bg-[#e05272]"
                      >
                        {isAr ? 'نعم' : 'Yes'}
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-2 py-1 rounded-md text-[11px] text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        {isAr ? 'إلغاء' : 'No'}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(project.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-[#FF6B8A] hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                      title={isAr ? 'حذف المشروع' : 'Delete'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
