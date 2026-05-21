import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const SiteContext = createContext();

export const SiteProvider = ({ children }) => {
    const [siteData, setSiteData] = useState({
        settings: null,
        socialLinks: [],
        stats: [],
        sections: []
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchSiteData = async () => {
        try {
            setLoading(true);
            // Fetch all global data in parallel
            const [settingsRes, socialRes, statsRes, sectionsRes] = await Promise.allSettled([
                api.getSettings(),
                api.getSocialLinks(),
                api.getStats(),
                api.getSections()
            ]);

            setSiteData({
                settings: settingsRes.status === 'fulfilled' ? settingsRes.value.data : {},
                socialLinks: socialRes.status === 'fulfilled' ? socialRes.value.data : [],
                stats: statsRes.status === 'fulfilled' ? statsRes.value.data : [],
                sections: sectionsRes.status === 'fulfilled' ? sectionsRes.value.data : []
            });
        } catch (err) {
            console.error('Failed to fetch site data:', err);
            setError('Failed to load site configuration');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSiteData();
    }, []);

    return (
        <SiteContext.Provider value={{ ...siteData, loading, error, refetch: fetchSiteData }}>
            {children}
        </SiteContext.Provider>
    );
};

export const useSiteContext = () => {
    const context = useContext(SiteContext);
    if (!context) {
        throw new Error('useSiteContext must be used within a SiteProvider');
    }
    return context;
};
