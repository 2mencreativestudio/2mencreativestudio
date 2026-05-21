import { useState, useEffect, useCallback } from 'react';
import api from '../api';

export const useBlog = (initialParams = { page: 1, limit: 6 }) => {
    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [params, setParams] = useState(initialParams);

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.getBlogPosts(params);
            setPosts(response.data || []);
            setPagination(response.pagination);
        } catch (err) {
            console.error('Error fetching blog posts:', err);
            setError('Failed to load blog posts');
        } finally {
            setLoading(false);
        }
    }, [params]);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

    const loadMore = () => {
        if (pagination && pagination.hasNextPage) {
            setParams(prev => ({ ...prev, page: prev.page + 1 }));
        }
    };

    return {
        posts,
        pagination,
        loading,
        error,
        loadMore,
        hasMore: pagination?.hasNextPage,
        refetch: fetchPosts
    };
};
