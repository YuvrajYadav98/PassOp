import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Navbar = () => {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    const handleLogout = () => {
        localStorage.removeItem("currentUser");

        toast.success("Logged out successfully!");

        navigate("/login");
    };

    return (
        <nav className="bg-green-500 text-black px-6 py-3 flex justify-between items-center">
            <Link
                to={currentUser ? "/manager" : "/login"}
                className="font-bold text-xl"
            >
                &lt;PassOP&gt;
            </Link>

           <div className="flex items-center gap-3">
    {currentUser ? (
        <>
            {/* User Profile */}
            <div className="group flex items-center gap-2 bg-white/70 border border-green-700 px-3 py-1.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300">
                
                {/* Avatar */}
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-green-700 text-white font-bold uppercase transition-transform duration-300 group-hover:scale-110">
                    {currentUser.username?.charAt(0)}
                </div>

                {/* Username */}
                <div className="hidden sm:flex flex-col leading-tight">
                    <span className="text-[10px] text-green-700 font-semibold uppercase tracking-wide">
                        Welcome
                    </span>

                    <span className="font-bold text-gray-800">
                        {currentUser.username}
                    </span>
                </div>
            </div>

            {/* Logout Button */}
            <button
                onClick={handleLogout}
                className="group flex items-center gap-2  hover:bg-green-800 bg-green-200 text-black border  px-4 py-2 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                </svg>

                <span>Logout</span>
            </button>
        </>
    ) : (
        <>
            <Link
                to="/login"
                className="font-semibold hover:underline"
            >
                Login
            </Link>

            <Link
                to="/register"
                className="font-semibold hover:underline"
            >
                Register
            </Link>
        </>
    )}
</div>
        </nav>
    );
};

export default Navbar;