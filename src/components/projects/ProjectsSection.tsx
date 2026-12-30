import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { projects } from '../../data/projects';
import { HorizontalSelectedWork } from './HorizontalSelectedWork';
import { ProjectCard } from './ProjectCard';
import styles from './ProjectsSection.module.css';

type CategoryFilter = 'all' | 'web' | 'uiux';

export const ProjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Flagship projects for the horizontal scroll showcase
  const selectedIds = [
    'dblkk',
    'dr-rasha-pharmacy',
    'aquasmart',
    'sinai-tech-portal',
    'athar',
    'grand-cafe',
    'zakaria-yahia-portfolio',
    'buildify-website',
  ];

  const selectedProjects = selectedIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is typeof projects[0] => Boolean(p));

  // The complete list of projects for the catalog section
  const webProjects = projects.filter((p) => p.tier === 1 || p.tier === 2);
  const uiProjects = projects.filter((p) => p.tier === 3);

  const displayedProjects = useMemo(() => {
    const base =
      activeTab === 'all'
        ? projects
        : activeTab === 'web'
          ? webProjects
          : uiProjects;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;

    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
    );
  }, [activeTab, searchQuery, webProjects, uiProjects]);

  return (
    <div id="projects" className={styles.projectsWrapper}>
      {/* 1. Horizontal Scroll Showcase (Featured Projects) */}
      <HorizontalSelectedWork projects={selectedProjects} />

      {/* 2. Complete Project Catalog & Design Prototypes */}
      <section className={styles.catalogSection} id="all-work">
        <div className="container">
          <div className={styles.catalogHeader}>
            <div>
              <span className={styles.catalogTag}>FULL DIRECTORY</span>
              <h2 className={styles.catalogTitle}>
                All Projects & <span className="gradient-text">Design Systems</span>
              </h2>
              <p className={styles.catalogSubtitle}>
                Explore the complete collection of production websites, full-stack applications, and Figma UI/UX prototypes.
              </p>
            </div>

            <div className={styles.controlsColumn}>
              {/* Live Search Input */}
              <div className={styles.searchWrapper}>
                <Search size={16} className={styles.searchIcon} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by project or tech (e.g. Next.js, AI, Figma)..."
                  className={styles.searchInput}
                  aria-label="Search projects"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className={styles.clearBtn}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Category Filter Tabs */}
              <div className={styles.tabsContainer}>
                <button
                  className={`${styles.tabBtn} ${activeTab === 'all' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('all')}
                >
                  All Projects ({projects.length})
                </button>
                <button
                  className={`${styles.tabBtn} ${activeTab === 'web' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('web')}
                >
                  Websites ({webProjects.length})
                </button>
                <button
                  className={`${styles.tabBtn} ${activeTab === 'uiux' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('uiux')}
                >
                  UI/UX Design ({uiProjects.length})
                </button>
              </div>
            </div>
          </div>

          {/* All Projects Grid */}
          {displayedProjects.length === 0 ? (
            <div className={styles.emptyResults}>
              <p>No projects matched "{searchQuery}".</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                className={styles.resetFiltersBtn}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className={styles.catalogGrid}>
              {displayedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} layout="grid" />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
