"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Layers,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { projectCategories, projectsData } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types/project.types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GithubIcon } from "@/components/ui/BrandIcons";

function ProjectTiltCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const hasFrontend = Boolean(project.github.frontend);
  const hasBackend = Boolean(project.github.backend);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onClick={() => onSelect(project)}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: "transform 0.18s ease-out",
      }}
      className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="relative h-52 w-full bg-[#101010] border-b border-[#303030] overflow-hidden">
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#101010]/85 backdrop-blur-md border border-[#303030] text-[#F5F5F5]">
              {project.category}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#FF6B24]/15 backdrop-blur-md border border-[#FF6B24]/45 text-[#FF9A50]">
              {project.status}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-display text-xl font-bold text-[#F5F5F5] group-hover:text-[#FF9A50] transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-[#101010] border border-[#303030] text-[11px] font-mono text-[#A1A1AA]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2.5 py-1 rounded-lg bg-[#101010] border border-[#303030] text-[11px] font-mono text-[#FF9A50]">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>

      <div
        className="px-6 pb-6 pt-4 border-t border-[#303030]/70 flex flex-wrap items-center justify-between gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          {hasFrontend ? (
            <a
              href={project.github.frontend}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#303030] bg-[#101010] text-xs font-mono text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
              aria-label={`Frontend GitHub repository for ${project.title}`}
              title="Frontend Repository"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>{hasBackend ? "FE" : "Code"}</span>
            </a>
          ) : null}

          {hasBackend ? (
            <a
              href={project.github.backend}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#303030] bg-[#101010] text-xs font-mono text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
              aria-label={`Backend GitHub repository for ${project.title}`}
              title="Backend Repository"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>BE</span>
            </a>
          ) : null}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl border border-[#303030] bg-[#101010] text-[#FF9A50] hover:text-[#101010] hover:bg-[#FF6B24] hover:border-[#FF6B24] transition-colors"
              aria-label={`Live demo for ${project.title}`}
              title="Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#101010] border border-[#303030] text-[#F5F5F5] hover:border-[#FF6B24] hover:text-[#FF9A50] transition-colors cursor-pointer"
        >
          <span>Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const PROJECTS_PER_PAGE = 6;

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [filteredProjects, safePage]);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 border-t border-[#303030]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Featured Projects"
          title="Featured Projects"
          description="Full-stack MERN applications, real-time web apps, and frontend projects built with modern web technologies."
        />

        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#FF6B24] text-[#101010] shadow-[0_0_20px_rgba(255,107,36,0.35)]"
                    : "border border-[#303030] bg-[#171717]/80 text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24]/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedProjects.map((project) => (
            <ProjectTiltCard
              key={project.id}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Projects pagination"
            className="mt-10 flex items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (page) => {
                const isCurrent = page === safePage;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`w-10 h-10 rounded-xl text-sm font-mono font-medium transition-all cursor-pointer ${
                      isCurrent
                        ? "bg-[#FF6B24] text-[#101010] shadow-[0_0_20px_rgba(255,107,36,0.35)]"
                        : "border border-[#303030] bg-[#171717]/80 text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24]/50"
                    }`}
                  >
                    {page}
                  </button>
                );
              }
            )}
          </nav>
        )}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl border border-[#303030] bg-[#171717] overflow-hidden shadow-2xl my-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <div className="relative h-56 sm:h-64 bg-[#101010] border-b border-[#303030]">
                <img
                  src={activeProject.previewImage}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-[#101010]/85 border border-[#303030] text-[#F5F5F5] hover:border-[#FF6B24] transition-colors cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#101010]/90 border border-[#303030] text-[#F5F5F5]">
                    {activeProject.category}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#FF6B24]/20 border border-[#FF6B24]/50 text-[#FF9A50]">
                    {activeProject.status}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    {activeProject.shortDescription}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#101010] border border-[#303030] p-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#FF9A50] mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>Overview</span>
                  </h4>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {activeProject.detailedExplanation}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#FF9A50] mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-xl bg-[#101010] border border-[#303030] text-xs font-mono text-[#F5F5F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#303030] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-3">
                    {activeProject.github.frontend && (
                      <a
                        href={activeProject.github.frontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[#303030] bg-[#101010] text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
                      >
                        <FolderGit2 className="w-4 h-4 text-[#FF6B24]" />
                        <span>
                          {activeProject.github.backend
                            ? "Frontend Repo"
                            : "GitHub Repo"}
                        </span>
                      </a>
                    )}
                    {activeProject.github.backend && (
                      <a
                        href={activeProject.github.backend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[#303030] bg-[#101010] text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
                      >
                        <FolderGit2 className="w-4 h-4 text-[#FF9A50]" />
                        <span>Backend Repo</span>
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-[#FF6B24] text-[#101010] hover:bg-[#FF9A50] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-medium border border-[#303030] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
