'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import PaginationControls from '@/components/PaginationControls';
import { projects, type ProjectItem } from '@/data/siteData';

export default function ProjectsPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlPage = Math.max(1, Number(searchParams.get('page') || '1') || 1);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [perPage, setPerPage] = useState(6);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / perPage));
  const currentPage = Math.min(urlPage, totalPages);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const handlePageChange = (nextPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextPage <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(nextPage));
    }
    const qs = params.toString();
    router.push(qs ? `/projects?${qs}` : '/projects', { scroll: true });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F3] font-sans text-[#6F6A63]">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-[#A98E73] transition-colors hover:text-[#4E463C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <div className="mt-4 max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#0891B2]">
            Portfolio Archive
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#4E463C] sm:text-5xl">
            Our Recent Digital Masterpieces
          </h1>
          <div className="mt-4 h-0.5 w-16 bg-[#A98E73]" />
          <p className="mt-4 font-sans text-base leading-relaxed text-[#6F6A63]">
            Browse custom full-stack platforms, EdTech systems, and e-commerce builds engineered
            for speed, reliability, and measurable growth.
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6A63]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (urlPage !== 1) handlePageChange(1);
              }}
              placeholder="Search projects or tech stack..."
              className="w-full rounded-md border border-[#E7E2DA] bg-white py-2.5 pl-10 pr-4 font-sans text-sm text-[#4E463C] outline-none transition-colors focus:border-[#0891B2]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  if (urlPage !== 1) handlePageChange(1);
                }}
                className={`rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'border-[#0891B2] bg-[#0891B2]/10 text-[#0891B2]'
                    : 'border-[#E7E2DA] bg-white text-[#6F6A63] hover:border-[#A98E73]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {paginatedProjects.length === 0 ? (
          <div className="robotic-review-panel mt-10 px-6 py-14 text-center">
            <p className="font-serif text-xl font-bold text-[#4E463C]">
              No Projects Match Your Filter
            </p>
            <p className="mt-2 font-sans text-sm text-[#6F6A63]">
              Try clearing your search or selecting &ldquo;All&rdquo; categories.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {paginatedProjects.map((project) => {
              const PreviewIcon = project.icon;
              const showImage = Boolean(project.image) && !failedImages[project.slug];
              return (
                <article
                  key={project.slug}
                  className="group flex flex-col overflow-hidden rounded-sm border border-[#E7E2DA] bg-white transition duration-300 hover:shadow-md"
                >
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EDEAE4] text-[#A98E73]">
                    {showImage && project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.slug]: true,
                          }))
                        }
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <PreviewIcon className="h-12 w-12 transition-transform duration-300 group-hover:scale-110" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap gap-3">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#6F6A63]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h2 className="mt-3 font-serif text-xl font-bold text-[#4E463C]">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#6F6A63]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#E7E2DA] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#A98E73] transition-colors hover:text-[#937A62]"
                      >
                        <span>View Project</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredProjects.length}
          itemsPerPage={perPage}
          itemLabel="projects"
          onPageChange={handlePageChange}
          onItemsPerPageChange={(next) => {
            setPerPage(next);
            handlePageChange(1);
          }}
          perPageOptions={[3, 6, 9]}
        />
      </main>

      <SiteFooter />

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-sm border border-[#E7E2DA] bg-white p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[#A98E73]">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-[#4E463C]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project modal"
                onClick={() => setSelectedProject(null)}
                className="rounded-sm p-1.5 text-[#6F6A63] transition-colors hover:bg-[#F7F6F3] hover:text-[#4E463C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 font-sans text-sm leading-relaxed text-[#6F6A63]">
              {selectedProject.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-[#E7E2DA] bg-[#F7F6F3] px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-[#4E463C]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-[#E7E2DA] pt-5">
              {selectedProject.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-sans text-sm text-[#4E463C]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A98E73]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#E7E2DA] pt-5">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-sm border border-[#E7E2DA] px-4 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#6F6A63] transition-colors hover:bg-[#F7F6F3]"
              >
                Close
              </button>
              <Link
                href={`/contact?project=${encodeURIComponent(selectedProject.title)}`}
                className="inline-flex items-center gap-2 rounded-sm bg-[#A98E73] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#937A62]"
              >
                Request Similar Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
