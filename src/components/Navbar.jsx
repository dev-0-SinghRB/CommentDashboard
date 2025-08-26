import React from 'react';
import SearchBar from './SearchBar';
const Navbar = () => {
    return (
        <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 sm:py-0 min-h-12 sm:h-14 md:h-16">
                    <div className="flex items-center justify-start sm:justify-start space-x-1 sm:space-x-2 md:space-x-3 min-w-0 flex-1 mb-2 sm:mb-0">
                        <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-3 min-w-0">
                            <img
                                src="/images.png"
                                alt="FreJun"
                                className="h-6 sm:h-8 md:h-10 w-auto object-contain flex-shrink-0"
                            />
                            <span className="text-sm sm:text-lg md:text-xl font-semibold text-gray-900 truncate">
                                Comments Dashboard
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center w-full sm:w-auto sm:flex-shrink-0 sm:ml-2 md:ml-4">
                        <div className="w-full sm:w-auto">
                            <SearchBar />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;