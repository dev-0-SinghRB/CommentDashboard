import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CommentsContext = createContext();

const initialState = {
    comments: [],
    posts: {},
    loading: true,
    error: null,
    searchTerm: '',
    currentPage: 1,
    itemsPerPage: 10,
    editedComments: {},
    filteredComments: [],
    paginatedComments: [],
    startIndex: 0,
    totalPages: 0
};

function commentsReducer(state, action) {
    switch (action.type) {
        case 'FETCH_START':
            return { ...state, loading: true, error: null };
        case 'FETCH_SUCCESS':
            return {
                ...state,
                loading: false,
                comments: action.payload.comments,
                posts: action.payload.posts
            };
        case 'FETCH_FAILURE':
            return { ...state, loading: false, error: action.payload };
        case 'SET_SEARCH_TERM':
            return { ...state, searchTerm: action.payload, currentPage: 1 };
        case 'SET_CURRENT_PAGE':
            return { ...state, currentPage: action.payload };
        case 'UPDATE_EDITED_COMMENT':
            const { commentId, field, value } = action.payload;
            const editedComments = { ...state.editedComments };

            if (!editedComments[commentId]) editedComments[commentId] = {};
            editedComments[commentId][field] = value;

            localStorage.setItem('editedComments', JSON.stringify(editedComments));

            return { ...state, editedComments };
        case 'LOAD_EDITED_COMMENTS':
            return {
                ...state,
                editedComments: JSON.parse(localStorage.getItem('editedComments')) || {}
            };
        case 'UPDATE_FILTERED_COMMENTS':
            return { ...state, filteredComments: action.payload };
        case 'UPDATE_PAGINATED_COMMENTS':
            return { ...state, paginatedComments: action.payload };
        case 'UPDATE_PAGINATION_DETAILS':
            return {
                ...state,
                startIndex: action.payload.startIndex,
                totalPages: action.payload.totalPages
            };
        default:
            return state;
    }
}

export function CommentsProvider({ children }) {
    const [state, dispatch] = useReducer(commentsReducer, initialState);

    useEffect(() => {
        dispatch({ type: 'LOAD_EDITED_COMMENTS' });
    }, []);

    return (
        <CommentsContext.Provider value={{ state, dispatch }}>
            {children}
        </CommentsContext.Provider>
    );
}

export function useComments() {
    const context = useContext(CommentsContext);
    if (!context) {
        throw new Error('useComments must be used within a CommentsProvider');
    }
    return context;
}