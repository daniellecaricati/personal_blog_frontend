import React, {useState, useEffect} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Post from "../../../models/Post";
import { search, remove } from "../../../services/Service";
import { useAuth } from "../../../contexts/UseAuth";
import { ToastAlert } from "../../../utils/ToastAlert";

export const DeletePost: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const { user, handleLogout } = useAuth();
    const token = user.token;

    const [post, setPost] = useState<Post>({
        id: 0,
        title: '',
        text: '',
        date: '',
        theme: null,
        user: null,
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        if (token === '') {
            ToastAlert('You must be logged in to access this page.', 'info');
            navigate('/login');
        }
    }, [token, navigate]);

    useEffect(() => {
        if (token === '' || id === undefined) return;

        let ignore = false;

        async function loadPostById() {
            setIsLoading(true);
            try {
                await search<Post>(
                    `/posts/${id}`,
                    (data) => {
                        if (!ignore) {
                            setPost({... data, text: data.text ?? '',

                            });
                        }
                    },
                    { headers: { Authorization: token,}, }
                );
            } catch (error: unknown) {
                if (ignore) return;
                const message = error instanceof Error ? error.message : String(error);
                if (message.includes('401')) {
                    handleLogout();
                } else {
                    console.error('Error fetching post by id:', error);
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadPostById();
        return () => {
            ignore = true;
        }
    }, [id, token, handleLogout] );

    function returnToPosts() {
        navigate('/posts');
    }

    async function handleDelete() {
        if (id === undefined) return;
        setIsLoading(true);
        try {
            await remove(`/posts/${id}`, {
                headers: { Authorization: token, }, 
            });
            ToastAlert('Post deleted successfully!', 'success');
            returnToPosts();        
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            if (message.includes('401')) {
                handleLogout();
            } else {
                console.error('Error deleting post:', error);
                ToastAlert('Error deleting post. Please try again.', 'error')
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-zinc-50 pt-32 pb-20 px-6 md:px-10 flex items-center justify-center">
            <div className="max-w-lg w-full bg-white border border-zinc-100 rounded-3xl shadow-xl overflow-hidden">
                <div className="p-8 md:p-10 space-y-6">

                    <div className="text-center space-y-2">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
                            Delete Post
                        </h1>
                        <p className="text-zinc-600 text-sm md:text-base">
                            Are you sure you want to delete the post below?
                        </p>
                    </div>
                    <div className="border border-zinc-200 rounded-2xl overflow-hidden">
                        <header className="py-2.5 px-6 bg-zinc-950 text-white font-bold text-lg flex items-center justify-between">
                            <span>Post #{post.id || id}</span>
                            {post.theme?.description && (
                                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-200">
                                    {post.theme.description}
                                </span>
                            )}
                        </header>
                        <div className="p-6 bg-slate-100 space-y-2">
                            <p className="text-2xl font-bold text-zinc-900 break-words">
                                {post.title || 'Loading...'}
                            </p>
                            {post.text && (
                                <p className="text-sm leading-relaxed text-zinc-700 whitespace-pre-line break-words">
                                    {post.text}
                                </p>
                            )}
                            {post.user?.name && (
                                <p className="text-sm text-zinc-500">
                                    Author: {post.user.name}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <button 
                            type="button"
                            onClick={returnToPosts}
                            disabled={isLoading}
                            className="w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-red-500 hover:bg-red-600 transition cursor-pointer disabled:opacity-60">
                            No    
                        </button>
                        <button 
                            type="button"
                            onClick={handleDelete}
                            disabled={isLoading}
                            className="w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-zinc-950 hover:bg-zinc-800 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
                                {isLoading ? (
                                    <ClipLoader color="#ffffff" size={20} />
                                ) : (
                                    <span>Yes</span>
                                )}
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};