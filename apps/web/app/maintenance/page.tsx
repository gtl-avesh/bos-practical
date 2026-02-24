import React from 'react';

export default function MaintenancePage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 text-center dark:bg-black">
            <div className="max-w-md space-y-6">
                <div className="flex justify-center">
                    <div className="h-20 w-20 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
                        <svg
                            className="h-10 w-10 text-zinc-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>
                    </div>
                </div>

                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                    System Maintenance
                </h1>

                <p className="text-lg text-zinc-600 dark:text-zinc-400">
                    We're currently performing some scheduled maintenance to improve our services.
                    We'll be back online shortly. Thank you for your patience!
                </p>

                <div className="pt-4">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                        <div className="h-full w-1/3 animate-progress bg-zinc-500"></div>
                    </div>
                </div>

                <p className="text-sm text-zinc-500 dark:text-zinc-500">
                    Estimated completion: Less than 15 minutes
                </p>
            </div>
        </div>
    );
}
