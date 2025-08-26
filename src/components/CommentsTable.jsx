import React from 'react';
import { useComments } from '../context/CommentsContext';
import EditableField from './EditableField';
import Pagination from './Pagination';

const CommentsTable = () => {
    const { state } = useComments();

    if (state.paginatedComments.length === 0 && !state.loading) {
        return (
            <div className="bg-white rounded-lg shadow overflow-hidden p-6 text-center">
                <p className="text-gray-500">
                    {state.searchTerm ? 'No comments match your search.' : 'No comments available.'}
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Body</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Post</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {state.paginatedComments.map(comment => (
                            <tr key={comment.id} className="hover:bg-gray-50 transition-colors duration-150">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{comment.email}</td>
                                <td className="px-6 py-4 whitespace-normal text-sm text-gray-900">
                                    <EditableField
                                        commentId={comment.id}
                                        field="name"
                                        value={comment.name}
                                    />
                                </td>
                                <td className="px-6 py-4 whitespace-normal text-sm text-gray-900">
                                    <EditableField
                                        commentId={comment.id}
                                        field="body"
                                        value={comment.body}
                                    />
                                </td>
                                <td className="px-6 py-4 whitespace-normal text-sm text-gray-500">
                                    {state.posts[comment.postId]?.title || 'Unknown post'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Pagination />
        </div>
    );
};

export default CommentsTable;