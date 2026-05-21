import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Settings, FileText, Layers,
    CreditCard, Award, Briefcase, Image,
    MessageSquare, Mail, FolderOpen, Share2,
    BarChart, PenTool, UserCheck, Globe
} from 'lucide-react';
import clsx from 'clsx';

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Settings, label: 'Site Settings', path: '/settings' },
    { icon: FileText, label: 'Pages', path: '/pages' },
    { icon: Layers, label: 'Sections', path: '/sections' },
    { icon: CreditCard, label: 'Expertise Cards', path: '/expertise' },
    { icon: PenTool, label: 'Skills', path: '/skills' },
    { icon: Briefcase, label: 'Experience', path: '/experience' },
    { icon: Image, label: 'Portfolio', path: '/portfolio' },
    { icon: Award, label: 'Certifications', path: '/certifications' },
    { icon: MessageSquare, label: 'Testimonials', path: '/testimonials' },
    { icon: UserCheck, label: 'Blog', path: '/blog' },
    { icon: Mail, label: 'Contact', path: '/contact' },
    { icon: FolderOpen, label: 'Media Library', path: '/media' },
    { icon: Globe, label: 'Services', path: '/services' },
    { icon: Share2, label: 'Social Links', path: '/social' },
    { icon: BarChart, label: 'SEO Settings', path: '/seo' },
];

const Sidebar = ({ isOpen, onClose }) => {
    const location = useLocation();

    return (
        <>
            {/* Mobile overlay */}
            <div
                className={clsx(
                    "fixed inset-0 bg-black/50 z-20 lg:hidden transition-opacity",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Sidebar */}
            <aside
                className={clsx(
                    "fixed top-0 left-0 bottom-0 w-64 bg-dark-secondary border-r border-border z-30 transition-transform duration-300 lg:translate-x-0 overflow-y-auto",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-dark font-bold">
                            JA
                        </div>
                        <span className="font-bold text-lg text-white">Portfolio CMS</span>
                    </div>
                </div>

                <nav className="p-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                                    isActive
                                        ? "bg-primary/10 text-primary border border-primary/20"
                                        : "text-gray-400 hover:bg-dark-tertiary hover:text-white"
                                )}
                                onClick={() => window.innerWidth < 1024 && onClose()}
                            >
                                <Icon size={20} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
