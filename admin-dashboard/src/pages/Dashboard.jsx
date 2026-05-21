import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Users, FileText, Image as ImageIcon, MessageSquare,
    ArrowUpRight, Plus, ExternalLink, Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const StatCard = ({ title, value, icon: Icon, color, link }) => (
    <div className="bg-dark-secondary border border-border rounded-xl p-6 hover:border-primary/50 transition-colors group">
        <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-lg bg-${color}-500/10 text-${color}-500 group-hover:bg-${color}-500/20 transition-colors`}>
                <Icon size={24} />
            </div>
            {link && (
                <Link to={link} className="text-gray-500 hover:text-white transition-colors">
                    <ArrowUpRight size={20} />
                </Link>
            )}
        </div>
        <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-white">{value}</p>
    </div>
);

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        projects: 0,
        posts: 0,
        messages: 0,
        media: 0
    });
    const [recentMessages, setRecentMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // In a real app, you might have a dedicated dashboard endpoint
                // For now, we'll simulate fetching stats
                // const response = await api.get('/stats/dashboard');

                // Simulating data for now
                setStats({
                    projects: 12,
                    posts: 5,
                    messages: 8,
                    media: 45
                });

                setRecentMessages([
                    { id: 1, name: 'John Doe', email: 'john@example.com', subject: 'Project Inquiry', date: '2 hours ago', status: 'new' },
                    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', subject: 'Collaboration', date: '5 hours ago', status: 'read' },
                    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', subject: 'Job Offer', date: '1 day ago', status: 'replied' },
                ]);
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="spinner w-8 h-8 text-primary"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Welcome back, {user?.full_name?.split(' ')[0] || 'Admin'}! 👋
                    </h1>
                    <p className="text-gray-400">Here's what's happening with your portfolio today.</p>
                </div>
                <div className="flex gap-3">
                    <Link
                        to="/portfolio/new"
                        className="btn btn-secondary flex items-center gap-2"
                    >
                        <Plus size={18} />
                        Add Project
                    </Link>
                    <Link
                        to="/blog/new"
                        className="btn btn-primary flex items-center gap-2"
                    >
                        <Plus size={18} />
                        Create Post
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Projects"
                    value={stats.projects}
                    icon={ImageIcon}
                    color="blue"
                    link="/portfolio"
                />
                <StatCard
                    title="Blog Posts"
                    value={stats.posts}
                    icon={FileText}
                    color="green"
                    link="/blog"
                />
                <StatCard
                    title="New Messages"
                    value={stats.messages}
                    icon={MessageSquare}
                    color="yellow"
                    link="/contact"
                />
                <StatCard
                    title="Media Files"
                    value={stats.media}
                    icon={Users}
                    color="purple"
                    link="/media"
                />
            </div>

            {/* Recent Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Messages */}
                <div className="lg:col-span-2 bg-dark-secondary border border-border rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white">Recent Messages</h2>
                        <Link to="/contact" className="text-primary hover:text-primary-light text-sm font-medium">
                            View All
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {recentMessages.map((msg) => (
                            <div key={msg.id} className="flex items-center justify-between p-4 bg-dark-tertiary rounded-lg border border-border/50 hover:border-primary/30 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                                        {msg.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium">{msg.name}</h4>
                                        <p className="text-sm text-gray-400">{msg.subject}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium mb-1 ${msg.status === 'new' ? 'bg-green-500/10 text-green-500' :
                                            msg.status === 'read' ? 'bg-gray-500/10 text-gray-400' :
                                                'bg-blue-500/10 text-blue-500'
                                        }`}>
                                        {msg.status.toUpperCase()}
                                    </span>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <Clock size={12} />
                                        {msg.date}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div className="bg-dark-secondary border border-border rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
                    <div className="space-y-3">
                        <Link to="/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-dark-tertiary text-gray-300 hover:text-white transition-colors">
                            <div className="p-2 rounded bg-gray-800 text-gray-400">
                                <Users size={18} />
                            </div>
                            <span>Update Profile</span>
                        </Link>
                        <Link to="/seo" className="flex items-center gap-3 p-3 rounded-lg hover:bg-dark-tertiary text-gray-300 hover:text-white transition-colors">
                            <div className="p-2 rounded bg-gray-800 text-gray-400">
                                <ArrowUpRight size={18} />
                            </div>
                            <span>SEO Settings</span>
                        </Link>
                        <Link to="/media" className="flex items-center gap-3 p-3 rounded-lg hover:bg-dark-tertiary text-gray-300 hover:text-white transition-colors">
                            <div className="p-2 rounded bg-gray-800 text-gray-400">
                                <ImageIcon size={18} />
                            </div>
                            <span>Upload Media</span>
                        </Link>
                        <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg hover:bg-dark-tertiary text-gray-300 hover:text-white transition-colors">
                            <div className="p-2 rounded bg-gray-800 text-gray-400">
                                <ExternalLink size={18} />
                            </div>
                            <span>View Live Site</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
