import React, {useState} from "react";
import { Link } from "react-router-dom";
import { PlusIcon } from "@phosphor-icons/react";
import type Theme from "../../../models/Theme";
import { ThemeCard } from "../themecard/ThemeCard";

export const ThemeList: React.FC = () => {
    const [themes] = useState<Theme[]>([
        {
            id: 1,
            description: 'Technology & Software Engineering',
            post: null,
        },
    ]);

    return (
        <main className="min-h-screen bg-zinc-50 pt-32 pb-20 px-6 md:px-10">
            <div className="max-w-7xl mx-auto space-y-10">
                {/*Page Header*/}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-betwrrn gap-4">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight">
                            Themes
                        </h1>
                        <p className="text-zinc-600 mt-2 text-base">
                            Browse all available topics and manage categories across your blog.
                        </p>
                    </div>
                    <Link to="/create-theme" className="inline-flex items-center justify-center gap-2 bg-zinc-950 text-white px-6 py-3.5 rounded-full font-semibold hover:bg-zinc-800 transition shadow-lg self-start sm:self-auto">
                        <PlusIcon size={20} weight="bold"/>
                        <span>New Theme</span>
                    </Link>
                </div>

                {/*Themes Grid*/}
                {themes.length === 0 ? (
                    <div className="bg-white border border-zinc-100 rounded-3xl p-12 text-center shadow-sm">
                        <p className="text-zinc-500 text-lg">
                            No themes found yet. Create your first theme to get started.
                        </p>
                    </div>
                ) : ( 
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {themes.map((theme) => (
                            <ThemeCard key={theme.id} theme={theme} />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};