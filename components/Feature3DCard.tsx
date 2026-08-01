import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Paperclip } from 'lucide-react';

interface Feature3DCardProps {
    title: string;
    description: string;
    icon: React.ElementType;
    color: string;
    stats?: string;
    tags?: string[];
    slug: string;
}

const Feature3DCard: React.FC<Feature3DCardProps> = ({ title, description, icon: Icon, color, stats, tags, slug }) => {
    return (
        <div className="relative h-full w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 transition-shadow hover:shadow-lg group flex flex-col">
            <div className={`mb-6 h-12 w-12 rounded-lg ${color} flex items-center justify-center`}>
                <Icon className={`w-7 h-7 sm:w-10 sm:h-10 text-white`} />
            </div>
            <div className="flex-1 flex flex-col">
                <div className="flex flex-row items-start mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
                    <Link
                        to={`/features/${slug}`}
                        className="inline-flex items-center gap-1 ml-4 mt-1.5 text-sm font-bold text-blue-500 hover:text-blue-500/80 transition-colors whitespace-nowrap group-hover:translate-x-1"
                    >
                        <Paperclip className="w-4 h-4" />
                    </Link>
                </div>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-1">
                    {description}
                </p>

                {/* Additional Info */}
                <div className="flex flex-col gap-3">
                    {stats && (
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-bold ${color.replace('bg-', 'text-')} bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 px-3 py-1 rounded-full`}>
                                {stats}
                            </span>
                        </div>
                    )}

                    {tags && tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag, i) => (
                                <span key={i} className="text-xs font-medium text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-1 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};

export default Feature3DCard;
