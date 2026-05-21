import { useState, useEffect, useCallback } from 'react';
import api from '../api';

export const usePortfolio = (initialFilters = {}) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState(initialFilters);

    const fetchProjects = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.getPortfolioProjects(filters);
            setProjects(response.data || []);
        } catch (err) {
            console.error('Error fetching portfolio:', err);
            setError('Failed to load projects');
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    const updateFilters = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    return { projects, loading, error, filters, updateFilters, refetch: fetchProjects };
};
