import React, { useEffect, useState } from 'react'

const LiveUserDirectory = () => {

    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) {
                    throw new Error("Faild to load!!")
                }
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }
        fetchUser();
    }, [])

    const filterdItems = users.filter((user) => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <>
            <div className="min-h-screen bg-slate-50 py-10 px-4">
                {/* Container card */}
                <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 p-6">

                    {/* Header */}
                    <h2 className="text-2xl font-bold text-center text-slate-800 mb-6 flex items-center justify-center gap-2">
                        <span>👤</span> Live User Directory
                    </h2>
                    {
                        !isLoading && !error && (
                            <div className="mb-6">
                                <input
                                    type="text"
                                    placeholder="Search users by name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150 text-slate-700 bg-slate-50 placeholder-slate-400"
                                />
                            </div>
                        )
                    }

                    {/* ⏳ Loading State */}
                    {
                        isLoading && (
                            <div className="flex flex-col items-center justify-center py-10 space-y-3">
                                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-blue-600 font-medium">Loading users... Please wait</p>
                            </div>
                        )
                    }
                    {/* ⚠️ Error State */}
                    {
                        error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center font-medium my-4">
                                Error:{error}
                            </div>

                        )
                    }

                    {/* ✅ Success State - User List */}
                    {!isLoading && !error && (
                        <>
                            {filterdItems.length === 0 ? (
                                <p className="text-center text-slate-500 py-6">No users found matching "{searchTerm}"</p>
                            ) : (
                                <ul className="space-y-3">
                                    {filterdItems.map((user) => (
                                        <li
                                            key={user.id}
                                            className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-150 transition duration-200 ease-in-out flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                                        >
                                            <div>
                                                <h4 className="text-base font-semibold text-slate-800">{user.name}</h4>
                                                <p className="text-xs text-slate-500">{user.username}</p>
                                            </div>
                                            <div className="text-sm text-slate-600 flex items-center gap-1 sm:self-center">
                                                <span className="text-slate-400">📧</span>
                                                <a href={`mailto:${user.email}`} className="hover:underline text-blue-600 sm:text-slate-600 sm:hover:text-blue-600">
                                                    Email:{user.email}
                                                </a>
                                            </div>
                                        </li>
                                    )
                                    )}
                                </ul>
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    )
}

export default LiveUserDirectory