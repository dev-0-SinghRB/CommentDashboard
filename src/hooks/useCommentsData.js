import { useEffect } from 'react';
import { useComments } from '../context/CommentsContext';

export const useCommentsData = () => {
    const { dispatch } = useComments();

    useEffect(() => {
        const fetchData = async () => {
            try {
                dispatch({ type: 'FETCH_START' });

                const [commentsResponse, postsResponse] = await Promise.all([
                    fetch('https://jsonplaceholder.typicode.com/comments'),
                    fetch('https://jsonplaceholder.typicode.com/posts')
                ]);

                if (!commentsResponse.ok) {
                    throw new Error(`Failed to fetch comments: ${commentsResponse.status}`);
                }

                if (!postsResponse.ok) {
                    throw new Error(`Failed to fetch posts: ${postsResponse.status}`);
                }

                const commentsData = await commentsResponse.json();
                const postsData = await postsResponse.json();

                const postsMap = {};
                postsData.forEach(post => {
                    postsMap[post.id] = post;
                });

                dispatch({
                    type: 'FETCH_SUCCESS',
                    payload: { comments: commentsData, posts: postsMap }
                });
            } catch (error) {
                console.error('Error fetching data:', error);
                dispatch({
                    type: 'FETCH_FAILURE',
                    payload: error.message || 'Failed to fetch data. Please try again later.'
                });
            }
        };

        fetchData();
    }, [dispatch]);
};