// components/Pagination.js
import React from 'react';
import { useComments } from '../context/CommentsContext';

const Pagination = () => {
    const { state, dispatch } = useComments();

    if (state.totalPages <= 1) return null;

    const handlePageChange = (page) => {
        dispatch({ type: 'SET_CURRENT_PAGE', payload: page });
        // Scroll to top of table for better UX
        document.querySelector('.overflow-x-auto')?.scrollIntoView({ behavior: 'smooth' });
    };

    const renderPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;

        let startPage = Math.max(1, state.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(state.totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => handlePageChange(i)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${state.currentPage === i
                            ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                >
                    {i}
                </button>
            );
        }

        return pages;
    };

    return (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">{state.startIndex + 1}</span> to{' '}
                        <span className="font-medium">
                            {Math.min(state.startIndex + state.itemsPerPage, state.filteredComments.length)}
                        </span> of{' '}
                        <span className="font-medium">{state.filteredComments.length}</span> results
                    </p>
                </div>
                <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                        <button
                            onClick={() => handlePageChange(Math.max(1, state.currentPage - 1))}
                            disabled={state.currentPage === 1}
                            className={`relative inline-flex items-center px-3 py-2 rounded-l-md border border-gray-300 text-sm font-medium ${state.currentPage === 1
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-white text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            Previous
                        </button>

                        {renderPageNumbers()}

                        <button
                            onClick={() => handlePageChange(Math.min(state.totalPages, state.currentPage + 1))}
                            disabled={state.currentPage === state.totalPages}
                            className={`relative inline-flex items-center px-3 py-2 rounded-r-md border border-gray-300 text-sm font-medium ${state.currentPage === state.totalPages
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-white text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            Next
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default Pagination;