import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EnvelopeSimpleIcon, IdentificationBadgeIcon, PlusIcon, SignOutIcon } from "@phosphor-icons/react";
import { useAuth } from "../../contexts/UseAuth";

export const Profile: React.FC = () => {
    const navigate = useNavigate();
    const { user, handleLogout } = useAuth();

    const defaultAvatarUrl: string = 'https://randomuser.me/api/portraits/women/44.jpg';

    const defaultCoverUrl: string = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1400&auto=format&fit=crop';

    useEffect(() => {
        if (user.token === '') {
            alert('You must be logged in to access your profile.');
            navigate('/login');
        }
    }, [user.token, navigate]);

    function logout() {
        handleLogout();
        alert('You have been logged out.');
        navigate('/login');
    }

    return (
        <main className="min-h-screen bg-zinc-50 pt-28 pb-20 px-6 md:px-10">
            <div className="max-w-4xl mx-auto">
                <section className="bg-white border border-zinc-100 rounded-3xl shadow-xl overflow-hidden">
                    {/*  Cover Banner  */}
                    <div className="relative h-56 md:h-64 w-full bg-zinc-900">
                        <img 
                            src={defaultCoverUrl}
                            alt="Profile cover banner"
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-zinc-950/20 to-transparent" />                       
                    </div>

                    {/* Profile Avatar & Details */}
                    <div className="px-6 md:px-10 pb-10">
                        <div className="-mt-20 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <img
                                src={user.photo || defaultAvatarUrl}
                                alt={user.name || user.username || 'User profile photo'}
                                className="w-36 h-26 rounded-full object-cover border-4 border-white shadow-xl bg-zinc-100"
                            />

                            <div className="flex flex-wrap items-center gap-3">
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

                        <div className="space-y-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
                                    {user.name || 'User'}
                                </h1>
                                <p className="text-zinc-500 text-sm mt-1">
                                    Personal Blog Member
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                                <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4">
                                    <EnvelopeSimpleIcon size={22} className="text-zinc-700 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                            Email / Username
                                        </p>
                                        <p className="text-sm font-semibold text-zinc-900 truncate">
                                            {user.username || 'Not available'}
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
                                            #{user.id || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};