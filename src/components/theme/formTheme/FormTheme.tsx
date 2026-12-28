import React, { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import type Theme from '../../../models/Theme';
import { search, register, update } from '../../../services/Service';
import { useAuth } from '../../../contexts/UseAuth';
import { ToastAlert } from '../../../utils/ToastAlert';

export const FormTheme: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { user, handleLogout } = useAuth();
    const token = user.token;

    const [theme, setTheme] = useState<Theme>({
        id: 0, 
        description: '',
        post: null,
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

        async function loadThemeById() {
            setIsLoading(true);
            try {
                await search<Theme>(
                    `/themes/${id}`,
                    (data) => {
                        if (!ignore) {
                            setTheme(data);
                        }
                    }, {
                        headers: {
                            Authorization: token,
                        }
                    }
                );
            } catch (error: unknown) {
                if (ignore) return;
                const message = error instanceof Error ? error.message : String(error);
                if (message.includes('401')) {
                    handleLogout();
                } else {
                    console.error('Error fetching theme by id:', error);
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadThemeById();

        return () => {
            ignore = true;
        };
    }, [id, token, handleLogout]);

    function updateState(e: ChangeEvent<HTMLInputElement>) {
        setTheme({...theme, [e.target.name]: e.target.value,});
    }

    function returnToThemes() {
        navigate('/themes');
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        const headers = {
            headers: {Authorization: token,},   
        };
        try {
            if (id !== undefined) {
                await update<Theme> ('/themes', theme, setTheme, headers);
                ToastAlert('Theme updated successfully!', 'success');
            } else {
                await register<Theme> ('/themes', theme, setTheme, headers);
                ToastAlert('Theme registered successfully!', 'success');
            }
            returnToThemes();
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            if (message.includes('401')) {
                handleLogout();
            } else {
                console.error('Error saving theme: ', error);
                ToastAlert('Error saving theme. Please check your data and try again.', 'error');
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-zinc-50 pt-32 pb-20 px-6 md:px-10 flex items-center justify-center">
            <div className="max-w-xl w-full bg-white  border-zinc-100 rounded-3xl shadow-xl p-8 md:p-10 space-y-6">
                <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight text-center">
                    {id !== undefined ? 'Edit Theme' : 'Register Theme'}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="description" className="text-sm font-semibold text-zinc700">Theme Description</label>
                        <input 
                            type = "text"
                            id = "description"
                            name= "description"
                            placeholder = "Describe your theme here"
                            value ={theme.description}
                            onChange={updateState}
                            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white transition" required 
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-zinc-950 text-white font-semibold py-3.5 px-6 rounded-xl hover:bg-zinc-800 transition duration-300 shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer">
                            {isLoading ? ( <ClipLoader color="#ffffff" size={20} /> )
                            : (
                                <span>{id !== undefined ? 'Update' : 'Register'}</span>
                            )}
                        </button>
                </form>
            </div>
        </main>
    );
};