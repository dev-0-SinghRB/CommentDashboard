// components/SearchBar.js
import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useComments } from '../context/CommentsContext';
import { useDebounce } from '../hooks/useDebounce';

const SearchBar = () => {
    const [localSearchTerm, setLocalSearchTerm] = useState('');
    const { dispatch } = useComments();

    const debouncedSearchTerm = useDebounce(localSearchTerm, 300);

    useEffect(() => {
        dispatch({ type: 'SET_SEARCH_TERM', payload: debouncedSearchTerm });
    }, [debouncedSearchTerm, dispatch]);

    const handleClear = () => {
        setLocalSearchTerm('');
    };

    return (
        <div className="relative rounded-md shadow-sm w-full max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
            </div>
            <input
                type="text"
                value={localSearchTerm}
                onChange={(e) => setLocalSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search comments..."
            />
            {localSearchTerm && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <button
                        onClick={handleClear}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default SearchBar;