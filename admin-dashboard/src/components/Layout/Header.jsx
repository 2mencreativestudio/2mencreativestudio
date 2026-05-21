import { Menu, LogOut, User, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Header = ({ onMenuClick }) => {
    const { user, logout } = useAuth();

    return (
        <header className="h-16 bg-dark-secondary border-b border-border flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10">
            <button
                onClick={onMenuClick}
                className="lg:hidden p-2 text-gray-400 hover:text-white"
            >
                <Menu size={24} />
            </button>

            <div className="flex items-center gap-4 ml-auto">
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors"
                >
                    <ExternalLink size={16} />
                    View Site
                </a>

                <div className="h-6 w-px bg-border mx-2" />

                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-white">{user?.full_name || 'Admin User'}</p>
                        <p className="text-xs text-gray-400 capitalize">{user?.role || 'Administrator'}</p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-dark-tertiary border border-border flex items-center justify-center">
                        <User size={16} className="text-primary" />
                    </div>

                    <button
                        onClick={logout}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
