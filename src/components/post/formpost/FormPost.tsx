import React, {useState, useEffect, type ChangeEvent, type FormEvent} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Post from "../../../models/Post";
import type Theme from "../../../models/Theme";
import { search, register, update } from "../../../services/Service";
import { useAuth } from "../../../contexts/UseAuth";
import { ToastAlert } from "../../../utils/ToastAlert";

export const FormPost: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { user, handleLogout } = useAuth();
    const token = user.token;

    const [themes, setThemes] = useState<Theme[]>([]);
    const [selectedTheme, setSelectedTheme] = useState<Theme>({
        id: 0, 
        description: '',
        post: null,
    });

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
            navigate('/login')
        }
    }, [token, navigate]);

    useEffect(() => {
        if (token === '') return;

        let ignore = false;

        async function loadThemes() {
            try {
                await search<Theme[]>(
                    '/themes',
                    (data) => {
                        if (!ignore) {
                            setThemes(data);
                        }
                    }, {
                        headers: {Authorization: token, }, 
                    }
                );
            } catch (error: unknown) {
                if (ignore) return;
                const message = error instanceof Error ? error.message : String(error);
                if (message.includes('401')) {
                    handleLogout();
                } else {
                    console.error('Error fetching themes: ', error);
                }
            }
        }

        loadThemes();

        return() => {
            ignore = true;
        };
    }, [token, handleLogout]);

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
                            setPost({...data, text: data.text ?? '',
                            });
                            if(data.theme) {
                                setSelectedTheme(data.theme);
                            }
                        }
                    },
                    { headers: {Authorization: token, }, }
                );
            } catch (error: unknown) {
                if (ignore) return;
                const message = error instanceof Error ? error.message : String(error);
                if (message.includes('401')) {
                    handleLogout();
                } else {
                    console.error('Error fetching post by id: ', error);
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
        };
    }, [id, token, handleLogout]);

    function updateState(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setPost({
            ...post, [e.target.name]: e.target.value,
            theme: selectedTheme.id !== 0 ? selectedTheme : post.theme,
            user: {
                id: user.id,
                name: user.name,
                username: user.username,
                password: '',
                photo: user.photo,
            },
        });
    }

    function handleThemeChange(e: ChangeEvent<HTMLSelectElement>) {
        const themeId = Number(e.target.value);
        const foundTheme = themes.find((t) => t.id === themeId) ?? {
            id: 0, 
            description: '',
            post: null,
        };
        setSelectedTheme(foundTheme);
        setPost((prev) => ({
            ...prev,
            theme: foundTheme.id !== 0 ? foundTheme : null,
        }));
    }

    function returnToPosts() {
        navigate('/posts');
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        const payload: Post = {
            ...post,
            text: post.text.trim(),
            theme: selectedTheme.id !== 0 ? selectedTheme : post.theme,
            user: {
                id: user.id,
                name: user.name,
                username: user.username,
                password: '',
                photo: user.photo,
            },
        };

        const headers = {
            headers: { Authorization:  token,} , 
        };
    
        try {
            if (id !== undefined) {
                await update<Post>('/posts', payload, setPost, headers);
                ToastAlert('Post updated successfully!','success');
            } else {
                await register<Post>('/posts', payload, setPost, headers);
                ToastAlert('Post registered successfully!', 'success');
            }
            returnToPosts();
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            if (message.includes('401')) {
                handleLogout();
            } else {
                console.error('Error saving post:', error);
                ToastAlert('Error saving post. Please check your data and try again.','error');
            }
        } finally {
        setIsLoading(false);
        }
    }
    
    const isThemeSelected = selectedTheme.description === '' && (post.theme?.id ?? 0) === 0;

    return (
        <main className="min-h-screen bg-zinc-50 pt-32 pb-20 px-6 md:px-10 flex items-center justify-center">
            <div className="max-w-2xl w-full bg-white border border-zinc-100 rounded-3xl shadow-xl p-8 md:p-10 space-y-6">
                <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight text-center">
                    {id !== undefined ? 'Edit Post' : 'Register Post'}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="title"
                            className="text-sm font-semibold text-zinc-700">
                            Title
                        </label>
                        <input 
                            type="text"
                            id="title"
                            name="title"
                            placeholder="Enter your post title"
                            value={post.title}
                            onChange={updateState}
                            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white transition" required
                        />      
                    </div>

                    <div className="flex flex-col gap-2">
                        <label 
                            htmlFor="text"
                            className="text-sm font-semibold text-zinc-700">
                            Content
                        </label>
                        <textarea  
                            id="text"
                            name="text"
                            rows={6}
                            placeholder="Write your post content here"
                            value={post.text}
                            onChange={updateState}
                            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white transition resize-y" 
                            required 
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label 
                            htmlFor="theme"
                            className="text-sm font-semibold text-zinc-700"> 
                            Theme 
                        </label>
                        <select 
                            id="theme"
                            name="theme"
                            value= {selectedTheme.id || post.theme?.id || ''}
                            onChange={handleThemeChange}
                            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white transition" required
                        >
                            <option value="" disabled>
                                Select a theme
                            </option>
                            {themes.map((theme) => (
                                <option key={theme.id} value={theme.id}>
                                    {theme.description}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button 
                        type="submit"
                        disabled={isLoading || isThemeSelected}
                        className="w-full bg-zinc-50 text-white font-semibold py-3.5 px-6 rounded-xl hover:bg-zinc-800 transition duration-300 shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                    >
                        {isLoading ? (<ClipLoader color="ffffff" size={20} />) : (
                            <span>{id !== undefined ? 'Update' : 'Register'}</span>
                        )}
                    </button>
                </form>
            </div>
        </main>
    );
};