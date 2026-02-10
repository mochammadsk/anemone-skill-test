import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
};

export default function Button({ children, className = '', type = 'button', ...props }: ButtonProps) {
    return (
        <button
            type={type}
            {...props}
            className={`inline-flex items-center justify-center gap-2 rounded-md border border-transparent bg-slate-800 px-4 py-2 text-center text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-700 hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ${className}`}
        >
            {children}
        </button>
    );
}
