import React, { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EnvelopeSimpleIcon, IdentificationBadgeIcon, PlusIcon, SignOutIcon, ImageIcon, PencilSimpleIcon, ShieldCheckIcon, XIcon } from "@phosphor-icons/react";
import { search, update } from "../../Service";
import { useAuth } from "../../../contexts/UseAuth";
import { ClipLoader } from "react-spinners";
import type Post from "../../../models/Post";
import type User from "../../../models/User";
import { ToastAlert } from "../../../utils/ToastAlert";

export const Profile: React.FC = () => {
    const navigate = useNavigate();
    const { user, handleLogout } = useAuth();

    const defaultAvatarUrl: string = 'https://randomuser.me/api/portraits/women/44.jpg';

    const defaultCoverUrl: string = 'https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

    const[profileUser, setProfileUser] = useState({
        id: user.id,
        name: user.name,
        username: user.username,
        photo: user.photo,
    });

    const [postsCount, setPostsCount] = useState<number | null>(null);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [isSaving, setIsSaving] = useState<boolean>(false);

    const [formData, setFormData] = useState({
        id: user.id,
        name: user.name,
        username: user.username,
        photo: user.photo,
        password: '',
    });

    useEffect(() => {
        if (user.token === '') {
            ToastAlert('You must be logged in to access your profile.', 'info');
            navigate('/login');
        }
    }, [user.token, navigate]);

    useEffect(() => {
        if (user.token === '') return;
        let ignore = false;

        async function loadUserPostsCount() {
            try {
                await search<Post[]>(
                    '/posts',
                    (data) => {
                        if (!ignore) {
                            const authored = data.filter(
                                (p) =>
                                    p.user?.id === user.id || 
                                    p.user?.username === user.username
                            );
                            setPostsCount(authored.length);
                        }
                    },
                    {headers : { Authorization: user.token,}, }
                );
            } catch {
                if (!ignore) {
                    setPostsCount(null);
                }
            }
        }

        loadUserPostsCount();
        
        return () => {
            ignore = true;
        };
    }, [user.token, user.id, user.username]);

    function handleToggleEdit() {
        if (!isEditing) {
            setFormData({
                id: profileUser.id,
                name: profileUser.name,
                username: profileUser.username,
                photo: profileUser.photo,
                password: '',
            });
        }
        setIsEditing((prev) => !prev);
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setFormData((prev) => ({...prev, [name]:value, }));
    }

    async function handleUpdateProfile(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (formData.password && formData.password.length < 8) {
            ToastAlert('Password must be at least 8 characters long.', 'error');
            return;
        }

        setIsSaving(true);
        try {
            const payload: User = {
                id: profileUser.id,
                name: formData.name.trim(),
                username: formData.username.trim(),
                photo: formData.photo.trim(),
                password: formData.password,
            };

            let updatedResponse: User = payload;

            await update<User>(
                '/users/update',
                payload, 
                (data) => {
                    updatedResponse = data;
                },
                { headers: { Authorization: user.token, }, }
            );

            const nextProfile = {
                id: updatedResponse.id || profileUser.id,
                name: updatedResponse.name || payload.name,
                username: updatedResponse.username || payload.username,
                photo: updatedResponse.photo ?? payload.photo,
            };

            setProfileUser(nextProfile);
            setFormData((prev) => ({ ...prev, password: '' }));
            setIsEditing(false);
            ToastAlert('Profile updated successfully!', 'success');
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            if (message.includes('401')) {
                handleLogout();
            } else {
                console.error('Error updating profile:', error);
                ToastAlert('Could not update profile. Please verify your details and try again.', 'error');
            }
        } finally {
            setIsSaving(false);
        }
    }

    function logout() {
        handleLogout();
        ToastAlert('You have been logged out.', 'info');
        navigate('/login');
    }

    return (
        <main className="min-h-screen bg-zinc-50 pt-28 pb-20 px-6 md:px-10">
            <div className="max-w-4xl mx-auto space-y-6">
                <section className="bg-white border border-zinc-100 rounded-3xl shadow-xl overflow-hidden">
                    {/*  Cover Banner  */}
                    <div className="relative z-0 h-40 md:h-48 w-full bg-zinc-900 overflow-hidden">
                        <img 
                            src={defaultCoverUrl}
                            alt="Profile cover banner"
                            className="w-full h-full object-cover opacity-75"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />                       
                    </div>

                    {/* Profile Avatar & Actions */}
                    <div className="relative z-10 px-6 md:px-10 pb-10">
                        <div className="-mt-20 md:-mt-24 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <img
                                src={profileUser.photo || defaultAvatarUrl}
                                alt={profileUser.name || profileUser.username || 'User profile photo'}
                                className="w-40 h-40  md:w-44 md:h-44 rounded-full object-cover object-top border-4 border-white shadow-xl bg-zinc-100 shrink-0"
                            />

                            <div className="flex flex-wrap items-center gap-2.5">
                                <button 
                                    type="button"
                                    onClick={handleToggleEdit}
                                    className="inline-flex items-center gap-2 border border-zinc-200 bg-white text-zinc-900 px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-100 transition cursor-pointer" 
                                >
                                    {isEditing ? <XIcon size={18} /> : <PencilSimpleIcon size={18} />}
                                    <span>{isEditing ? 'Cancel Edit' : 'Edit Profile' }</span>
                                </button>
                                <Link 
                                    to="/create-post"
                                    className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-800 transition shadow-md"
                                >
                                    <PlusIcon size={18} weight="bold" />
                                    <span>New Post</span>
                                </Link>
                                <button 
                                    type="button"
                                    onClick={logout}
                                    className="inline-flex items-center gap-2 border border-zinc-200 text-zinc-700 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition cursor-pointer"
                                >
                                    <SignOutIcon size={18} />
                                    <span>Exit</span>
                                
                                </button>                              
                            </div>                                
                        </div>

                        {/* User Identity */}
                        <div className="space-y-6">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
                                    {profileUser.name || 'User'}
                                </h1>
                                <p className="text-zinc-500 text-sm mt-1">
                                    Personal Blog Member
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4">
                                    <EnvelopeSimpleIcon size={22} className="text-zinc-700 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                            Email / Username
                                        </p>
                                        <p className="text-sm font-semibold text-zinc-900 truncate">
                                            {profileUser.username || 'Not available'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4">
                                    <IdentificationBadgeIcon size={22} className="text-zinc-700 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                            User ID
                                        </p>
                                        <p className="text-sm font-mono font-semibold text-zinc-900">
                                            #{profileUser.id || 0}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4">
                                    <ImageIcon size={22} className="text-zinc-700 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                            Photo URL
                                        </p>
                                        <p className="text-sm font-medium text-zinc-900 truncate">
                                            {profileUser.photo || 'Using default avatar'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4">
                                    <ShieldCheckIcon size={22} className="text-zinc-700 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                            Session & Posts
                                        </p>
                                        <p className="text-sm font-semibold text-zinc-900">
                                            Authenticated {postsCount !==null ? `· ${postsCount} post(s)` : ''}
                                        </p>
                                    </div>
                                </div>
                            </div>                           
                        </div>

                        {/* Edit Profile Form */}
                        {isEditing && (
                            <form
                                onSubmit={handleUpdateProfile}
                                className="mt-8 pt-8 border-t border-zinc-200 space-y-5"
                            >
                                <h2 className="text-xl font-bold text-zinc-950">
                                    Update Profile Information
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label 
                                            htmlFor="name"
                                            className="text-sm font-semibold text-zinc-700">
                                            Full name
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            htmlFor="username"
                                            className="text-sm font-semibold text-zinc-700">
                                            Email / Username
                                        </label>
                                        <input
                                            id="username"
                                            name="username"
                                            type="email"
                                            value={formData.username}
                                            onChange={handleChange}
                                            required
                                            className="px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white"
                                        />
                                    </div>
                                    
                                    <div className="flez flex-col gap-1.5">
                                        <label 
                                            htmlFor="photo"
                                            className="text-sm font-semibold text-zinc-700">
                                            Profile Photo URL
                                        </label>
                                        <input
                                            id="photo"
                                            name="photo"
                                            type="url"
                                            placeholder="https://..."
                                            value={formData.photo}
                                            onChange={handleChange}
                                            className="px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white" 
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            htmlFor="password"
                                            className="text-sm font-semibold text-zinc-700">
                                            New Password (optional)
                                        </label>
                                        <input  
                                            id="password"
                                            name="password"
                                            type="password"
                                            placeholder="Min. 8 characters"
                                            value={formData.password}
                                            onChange={handleChange}
                                            className="px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsEditing(false)}
                                        className="px-5 py-3 rounded-xl border border-zinc-200 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 transition cursor-pointer">
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit"
                                        disabled={isSaving}
                                        className="px-6 py-3 rounded-xl bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition inline-flex items-center gap-2 disabled:opacity-70 cursor-pointer" >
                                        {isSaving ? (
                                            <ClipLoader color="#ffffff"  size={18} />
                                        ) : (
                                            <span>Save Changes</span>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
};