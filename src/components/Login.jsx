import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = (e) => {
        e.preventDefault();

        if (!form.email.trim() || !form.password.trim()) {
            toast.error("Please enter email and password!");
            return;
        }

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            (user) =>
                user.email.toLowerCase() ===
                    form.email.toLowerCase() &&
                user.password === form.password
        );

        if (!user) {
            toast.error("Invalid email or password!");
            return;
        }

        localStorage.setItem(
            "currentUser",
            JSON.stringify({
                id: user.id,
                username: user.username,
                email: user.email,
            })
        );

        toast.success(`Welcome ${user.username}!`);

        setTimeout(() => {
            navigate("/manager");
        }, 500);
    };

    return (
        <div className="min-h-[88vh] flex justify-center items-center p-4">
            <div className="bg-green-100 border border-green-600 rounded-2xl p-6 w-full max-w-md shadow-lg">
                <h1 className="text-3xl font-bold text-center mb-2">
                    <span className="text-green-500">&lt;</span>
                    Pass
                    <span className="text-green-500">OP&gt;</span>
                </h1>

                <p className="text-center text-green-800 mb-6">
                    Login to your account
                </p>

                <form
                    onSubmit={handleLogin}
                    className="flex flex-col gap-4"
                >
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        className="border border-green-600 rounded-full px-4 py-2 outline-none"
                    />

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                        className="border border-green-600 rounded-full px-4 py-2 outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-green-500 hover:bg-green-400 border border-green-800 rounded-full py-2 font-semibold"
                    >
                        LOGIN
                    </button>
                </form>

                <p className="text-center mt-5">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-green-700 font-bold hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;