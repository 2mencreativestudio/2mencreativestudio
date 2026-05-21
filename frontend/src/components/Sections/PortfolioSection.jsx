import React, { useState, useMemo } from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import CardGridSkeleton from '../Loading/CardGridSkeleton';
import ErrorBoundary from '../ErrorBoundary';

const PortfolioGrid = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const { projects, loading, error } = usePortfolio();

    // Extract unique categories from projects
    const categories = useMemo(() => {
        if (!projects.length) return ['All'];
        const cats = new Set(projects.map(p => p.category));
        return ['All', ...Array.from(cats)];
    }, [projects]);

    // Filter projects based on active category
    const filteredProjects = useMemo(() => {
        if (activeCategory === 'All') return projects;
        return projects.filter(p => p.category === activeCategory);
    }, [projects, activeCategory]);

    if (loading) return <CardGridSkeleton count={6} />;

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-400 mb-4">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="text-primary hover:underline"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (!projects.length) {
        return (
            <div className="text-center py-12 text-gray-400">
                <p>No projects found yet. Check back soon!</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4">
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                ? 'bg-primary text-dark shadow-lg shadow-primary/25 scale-105'
                                : 'bg-dark-secondary text-gray-400 hover:text-white hover:bg-dark-tertiary'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project) => (
                    <div
                        key={project.id}
                        className="group relative bg-dark-secondary rounded-xl overflow-hidden border border-border/30 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                    >
                        {/* Image */}
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={project.featured_image || 'https://via.placeholder.com/600x400'}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60" />

                            {/* Overlay Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2 block">
                                    {project.category}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 pt-2">
                            <p className="text-gray-400 text-sm line-clamp-3 mb-4">
                                {project.short_description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tags?.slice(0, 3).map(tag => (
                                    <span key={tag} className="text-xs px-2 py-1 bg-dark-tertiary text-gray-300 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Action */}
                            <a
                                href={`/portfolio/${project.slug}`}
                                className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all"
                            >
                                View Project <span className="ml-1">→</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const PortfolioSection = () => {
    return (
        <section id="portfolio" className="py-20 bg-dark relative">
            <div className="container mx-auto px-4 mb-12 text-center">
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
                    My Work
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Featured Projects
                </h2>
                <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>

            <ErrorBoundary>
                <PortfolioGrid />
            </ErrorBoundary>
        </section>
    );
};

export default PortfolioSection;
