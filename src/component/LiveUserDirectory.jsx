import React, { useEffect, useState } from 'react'

const LiveUserDirectory = () => {

    const [users, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) {
                    throw new Error("Faild to Load");
                }
                const data = await response.json();
                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, [])

    return (
        <>
            <div className="min-h-screen bg-slate-50 py-10 px-4">
                {/* Container card */}
                <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 p-6">

                    {/* Header */}
                    <h2 className="text-2xl font-bold text-center text-slate-800 mb-6 flex items-center justify-center gap-2">
                        <span>👤</span> Live User Directory
                    </h2>

                    {/* ⏳ Loading State */}

                    {
                        loading && (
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

                    {
                        !loading && !error && (
                            <ul className="space-y-3">
                                {
                                    users.map((item) => {
                                        return (
                                            <li
                                                key={item.id}
                                                className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-150 transition duration-200 ease-in-out flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                                            >
                                                <div>
                                                    <h4 className="text-base font-semibold text-slate-800">{item.name}</h4>
                                                    <p className="text-xs text-slate-500">{item.username}</p>
                                                </div>
                                                <div className="text-sm text-slate-600 flex items-center gap-1 sm:self-center">
                                                    <span className="text-slate-400">📧</span>
                                                    <a href={`mailto:${item.email}`} className="hover:underline text-blue-600 sm:text-slate-600 sm:hover:text-blue-600">
                                                        Email:{item.email}
                                                    </a>
                                                </div>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        )
                    }

                </div>
            </div>
        </>
    )
}

export default LiveUserDirectory