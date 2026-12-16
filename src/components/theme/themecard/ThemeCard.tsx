import React from "react";
import { Link } from "react-router-dom";
import { PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";
import type Theme from "../../../models/Theme";

interface ThemeCardProps {
    theme: Theme;
}

export const ThemeCard: React.FC<ThemeCardProps> = ({theme}) => {
    return (
        <div className="bg-white border border-zinc-100 rounded-3xl shadow-xl overflow-hidden flex flex-col justify-between">
            {/*Header*/}
            <div className="bg-zinc-950 text-white px-6 py-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Theme
                </span>
                <span className="text-xs font-mono bg-zinc-800 px-2.5 py-1 rounded-full text-zinc-200">
                    #{theme.id}
                </span>
            </div>

            {/*Body*/}
            <div className="p-6 flex-grow flex items-center">
                <p className="text-2xl font-bold text-zinc-900 tracking-tight break-words">
                    {theme.description}
                </p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 border-t border-zinc-100">
                <Link to={`/edit-theme/${theme.id}`}
                className="py-3.5 px-4 flex items-center justify-center gap-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-950 transition border-r border-zinc-100">
                    <PencilSimpleIcon size={18} />
                    <span>Edit</span>
                </Link>
                <Link to={`/delete-theme/${theme.id}`}
                className="py-3.5 px-4 flex items-center justify-center gap-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition">
                    <TrashIcon size={18} />
                    <span>Delete</span>
                </Link>
            </div>
        </div>
    )
}
