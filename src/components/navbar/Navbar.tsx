import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SignOutIcon } from '@phosphor-icons/react';
import { useAuth } from '../../contexts/UseAuth';
 

export const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const { user, handleLogout } = useAuth();

    const defaultAvatarUrl: string =
        'https://randomuser.me/api/portraits/women/44.jpg';

    const isAuthenticated = user.token !== '';

    function logout() {
        handleLogout();
        alert('You have been logged out.');
        navigate('/login');
    }

    return (
        <header className="fixed top-4 left-0 right-0 z-50 px-4 md:px-6">
            <nav className="max-w-7xl mx-auto h-18 bg-white/90 backdrop-blur-sm border border-zinc-200 rounded-full px-6 shadow-md flex items-center justify-between gap-4">
                {/* Logo / Brand Name */}
                <Link
                    to="/home"
                    className="text-xl md:text-2xl font-extrabold text-zinc-950 tracking-tight whitespace-nowrap shrink-0"
                >
                    Personal Blog
                </Link>

                {/* Navigation Links */}
                <ul className="flex items-center gap-5 md:gap-8 text-sm md:text-base font-medium text-zinc-700">
                    <li className="whitespace-nowrap">
                        <Link to="/posts" className="hover:text-zinc-950 transition">
                            Posts
                        </Link>
                    </li>
                    <li className="whitespace-nowrap">
                        <Link to="/themes" className="hover:text-zinc-950 transition">
                            Themes
                        </Link>
                    </li>
                    <li className="whitespace-nowrap">
                        <Link
                            to="/create-theme"
                            className="hover:text-zinc-950 transition"
                        >
                            Create Theme
                        </Link>
                    </li>
                    <li className="whitespace-nowrap">
                        <Link to="/profile" className="hover:text-zinc-950 transition">
                            Profile
                        </Link>
                    </li>
                </ul>

                {/* User Profile / Auth Actions */}
                <div className="flex items-center gap-3 border-l pl-5 border-zinc-200 shrink-0">
                    {isAuthenticated ? (
                        <>
                            <img
                                src={user.photo || defaultAvatarUrl}
                                alt={user.name || user.username || 'User Profile'}
                                className="w-9 h-9 rounded-full object-cover border-2 border-zinc-100"
                            />
                            <button
                                type="button"
                                onClick={logout}
                                className="flex items-center gap-1.5 text-sm md:text-base font-medium text-zinc-700 hover:text-red-600 transition cursor-pointer whitespace-nowrap"
                            >
                                <SignOutIcon size={18} />
                                <span>Exit</span>
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="bg-zinc-950 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-zinc-800 transition whitespace-nowrap inline-flex items-center justify-center"
                        >
                            Log in
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
};