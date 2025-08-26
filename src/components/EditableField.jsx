import React, { useState, useEffect } from 'react';
import { Edit2, Save, X } from 'lucide-react';
import { useComments } from '../context/CommentsContext';

const EditableField = ({ commentId, field, value }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(value);
    const [error, setError] = useState('');
    const { state, dispatch } = useComments();

    const savedValue = state.editedComments[commentId]?.[field] || value;

    const handleSave = () => {
        if (!editValue.trim()) {
            setError('This field cannot be empty');
            return;
        }

        if (editValue.length > 500) {
            setError('Value is too long (max 500 characters)');
            return;
        }

        setError('');
        dispatch({
            type: 'UPDATE_EDITED_COMMENT',
            payload: { commentId, field, value: editValue }
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditValue(savedValue);
        setError('');
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    useEffect(() => {
        setEditValue(savedValue);
    }, [savedValue]);

    if (isEditing) {
        return (
            <div className="w-full">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className={`flex-1 px-2 py-1 border rounded text-sm ${error ? 'border-red-500' : 'border-gray-300'}`}
                        autoFocus
                    />
                    <button
                        onClick={handleSave}
                        className="text-green-600 hover:text-green-800 transition-colors"
                        title="Save"
                    >
                        <Save size={16} />
                    </button>
                    <button
                        onClick={handleCancel}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Cancel"
                    >
                        <X size={16} />
                    </button>
                </div>
                {error && (
                    <p className="mt-1 text-xs text-red-600">{error}</p>
                )}
            </div>
        );
    }

    return (
        <div className="flex items-center group w-full">
            <span className="flex-1 break-words">{savedValue}</span>
            <button
                onClick={() => setIsEditing(true)}
                className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600 hover:text-blue-800"
                title="Edit"
            >
                <Edit2 size={14} />
            </button>
        </div>
    );
};

export default EditableField;