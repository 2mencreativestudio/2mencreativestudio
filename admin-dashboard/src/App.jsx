import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// Placeholder components for routes not yet implemented
const PlaceholderPage = ({ title }) => (
    <div className="p-8 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">{title}</h1>
        <p className="text-gray-400">This page is under construction.</p>
    </div>
);

function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route path="/" element={
                <ProtectedRoute>
                    <Layout />
                </ProtectedRoute>
            }>
                <Route index element={<Dashboard />} />

                {/* Settings & Configuration */}
                <Route path="settings" element={<PlaceholderPage title="Site Settings" />} />
                <Route path="pages" element={<PlaceholderPage title="Pages Manager" />} />
                <Route path="sections" element={<PlaceholderPage title="Sections Manager" />} />
                <Route path="seo" element={<PlaceholderPage title="SEO Settings" />} />

                {/* Content Management */}
                <Route path="expertise" element={<PlaceholderPage title="Expertise Cards" />} />
                <Route path="skills" element={<PlaceholderPage title="Skills Manager" />} />
                <Route path="experience" element={<PlaceholderPage title="Experience Timeline" />} />
                <Route path="portfolio" element={<PlaceholderPage title="Portfolio Projects" />} />
                <Route path="certifications" element={<PlaceholderPage title="Certifications" />} />
                <Route path="testimonials" element={<PlaceholderPage title="Testimonials" />} />
                <Route path="blog" element={<PlaceholderPage title="Blog Posts" />} />
                <Route path="services" element={<PlaceholderPage title="Services & Packages" />} />

                {/* Communication & Media */}
                <Route path="contact" element={<PlaceholderPage title="Contact Submissions" />} />
                <Route path="media" element={<PlaceholderPage title="Media Library" />} />
                <Route path="social" element={<PlaceholderPage title="Social Links" />} />

                {/* Catch all - redirect to dashboard */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}

export default App;
