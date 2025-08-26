import React, { useEffect } from 'react';
import { useComments } from '../context/CommentsContext';
import { useCommentsData } from '../hooks/useCommentsData';
import CommentsTable from './CommentsTable';
import ErrorMessage from './ErrorMessage';
import LoadingSpinner from './LoadingSpinner';

const CommentsDashboard = () => {
    const { state, dispatch } = useComments();
    useCommentsData();

    useEffect(() => {
        if (state.comments.length === 0) return;

        const filtered = state.comments.filter(comment => {
            if (!state.searchTerm) return true;

            const searchLower = state.searchTerm.toLowerCase();
            const postTitle = state.posts[comment.postId]?.title || '';

            return (
                comment.email.toLowerCase().includes(searchLower) ||
                comment.name.toLowerCase().includes(searchLower) ||
                comment.body.toLowerCase().includes(searchLower) ||
                postTitle.toLowerCase().includes(searchLower)
            );
        });

        dispatch({ type: 'UPDATE_FILTERED_COMMENTS', payload: filtered });
    }, [state.comments, state.posts, state.searchTerm, dispatch]);

    useEffect(() => {
        if (state.filteredComments.length === 0) return;

        const startIndex = (state.currentPage - 1) * state.itemsPerPage;
        const paginated = state.filteredComments.slice(startIndex, startIndex + state.itemsPerPage);
        const totalPages = Math.ceil(state.filteredComments.length / state.itemsPerPage);

        dispatch({ type: 'UPDATE_PAGINATED_COMMENTS', payload: paginated });
        dispatch({
            type: 'UPDATE_PAGINATION_DETAILS',
            payload: { startIndex, totalPages }
        });
    }, [state.filteredComments, state.currentPage, state.itemsPerPage, dispatch]);

    if (state.loading) {
        return <LoadingSpinner />;
    }

    if (state.error) {
        return <ErrorMessage message={state.error} />;
    }

    return <CommentsTable />;
};

export default CommentsDashboard;