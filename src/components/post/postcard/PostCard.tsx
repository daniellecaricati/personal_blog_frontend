import React from 'react';
import { Link } from 'react-router-dom';
import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react';
import type Post from '../../../models/Post';

interface PostCardProps {
    post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({post}) => {
    const defaultAvatarUrl: string = 'http://randomuser.me/api/portraits/women/44.jpg';

    const formattedDate = post.date ? new Intl.DateTimeFormat('en-US', {
        dateStyle: 'medium',
    }).format(new Date(post.date))
    : '';

    return (
        <article className="bg-white border border-zinc-100 rounded-3xl shadow-xl overflow-hidden flex flex-col justify-between">
            {/* Header: Author Photo & Name */}
            <header className="bg-zinc-950 text-white px-6 py-4 flex items-center gap-4">
                <img 
                    src={post.user?.photo || defaultAvatarUrl}
                    alt={post.user?.name || post.user?.username || 'Post author'}
                    className="w-11 h-11 rounded-full object-cover border-2 border-zinc-700 shrink-0"
                />
                <div className="min-w-0">
                    <h2 className="text-base font-bold truncate">
                        {post.user?.name || post.user?.username || 'Author'}
                    </h2>
                    <span className="text-xs text-zinc-400">#{post.id}</span>
                </div>
            </header>

            {/* Body: Title & Theme */}
            <div className="p-6 flex-grow space-y-3 bg-slate-50">
                <h3 className="text-2xl font-extrabold text-zinc-950 tracking-tight break-words">
                    {post.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-700 tracking-tight whitespace-pre-line break-words">
                    {post.text}
                </p>
                {post.theme?.description && (
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-zinc-200 text-zinc-800">
                        {post.theme.description}
                    </span>
                )}
                {formattedDate && (
                    <p className="text-xs font-medium text-zinc-500 pt-1">
                        {formattedDate}
                    </p>
                )}
            </div>

            {/*Actions: Edit & Delete */}
            <div className="grid grid-cols-2 border-t border-zinc-100 bg-white">
                <Link 
                    to={`/edit-post/${post.id}`}
                    className="py-3.5 px-4 flex items-center justify-center gap-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition border-r border-zinc-100">
                       <PencilSimpleIcon size={18} />
                       <span>Edit</span> 
                </Link>
                <Link 
                    to={`/delete-post/${post.id}`}
                    className="py-3.5 px-4 flex items-center justify-center gap-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition">
                    <TrashIcon size={18} />
                    <span>Delete</span>
                </Link>
            </div>
        </article>
    );
};