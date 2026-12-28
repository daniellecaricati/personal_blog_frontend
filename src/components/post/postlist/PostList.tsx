import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlusIcon } from '@phosphor-icons/react';
import { SyncLoader } from 'react-spinners';
import type Post from '../../../models/Post';
import { search } from '../../../services/Service';
import { useAuth } from '../../../contexts/UseAuth';
import { PostCard } from '../postcard/PostCard';    
import { ToastAlert } from '../../../utils/ToastAlert';

export const PostList: React.FC = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [posts, setPosts] = useState<Post[]>([]);
    const { user, handleLogout } = useAuth();
    const token = user.token;

    useEffect(() => {
        if (token === '') {
            ToastAlert('You must be logged in to access this page.', 'info');
            navigate('/login');
        }
    }, [token, navigate]);

    useEffect(() => {
        if (token === '') return;
        let ignore = false;
        async function loadPosts() {
            setIsLoading(true);
            try {
                await search<Post[]>(
                    '/posts',
                    (data) => {
                        if (!ignore) {
                            setPosts(data);
                        }
                    },
                    { headers: { Authorization: token, },}
                );
            } catch (error: unknown) {
                if (ignore) return;
                const message = error instanceof Error ? error.message : String(error);
                if (message.includes('401')) {
                    handleLogout();
                } else {
                    console.error('Error fetching posts:', error)
                }             
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadPosts();

        return () => {
            ignore = true;
        }
    }, [token, handleLogout]);


    return (
        <main className="min-h-screen bg-zinc-50 pt-32 pb-20 px-6 md:px-10">
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight">
                            Posts
                        </h1>
                        <p className="text-zinc-600 mt-2 text-base">
                            Read all published articles and manage your blog posts.
                        </p>
                    </div>

                    <Link 
                        to="/create-post"
                        className="inline-flex items-center justify-center gap-2 bg-zinc-950 text-white px-6 py-3.5 rounded-full font-semibold hover:bg-zinc-800 transition shadow-lg">
                        <PlusIcon size={20} weight="bold"/>
                        <span>New Post</span>
                    </Link>
                </div>

                {/* Loading Spinner*/}
                {isLoading && (
                    <div className="flex justify-center my-12">
                        <SyncLoader color="#312e81" size={32}/>
                    </div>
                )}

                {/* Empty State Message */}
                {!isLoading && posts.length === 0 && (
                    <div className="text-center my-12">
                        <span className="text-3xl font-semibold text-zinc-600">
                            No Post was found!
                        </span>
                    </div>
                )}
                
                {/* Posts Grid */}
                {!isLoading && posts.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};