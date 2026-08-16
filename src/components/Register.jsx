import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleRegister = (e) => {
        e.preventDefault();

        if (
            !form.username.trim() ||
            !form.email.trim() ||
            !form.password.trim() ||
            !form.confirmPassword.trim()
        ) {
            toast.error("Please fill all fields!");
            return;
        }

        if (form.password.length < 6) {
            toast.error("Password must be at least 6 characters!");
            return;
        }

        if (form.password !== form.confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }

        const existingUsers =
            JSON.parse(localStorage.getItem("users")) || [];

        const userExists = existingUsers.some(
            (user) =>
                user.email.toLowerCase() === form.email.toLowerCase()
        );

        if (userExists) {
            toast.error("User already exists!");
            return;
        }

        const newUser = {
            id: crypto.randomUUID(),
            username: form.username,
            email: form.email,
            password: form.password,
        };

        const updatedUsers = [...existingUsers, newUser];

        localStorage.setItem(
            "users",
            JSON.stringify(updatedUsers)
        );

        toast.success("Registration successful!");

        setTimeout(() => {
            navigate("/login");
        }, 800);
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
                    Create your account
                </p>

                <form
                    onSubmit={handleRegister}
                    className="flex flex-col gap-4"
                >
                    <input
                        type="text"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        placeholder="Enter username"
                        className="border border-green-600 rounded-full px-4 py-2 outline-none"
                    />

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

                    <input
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm password"
                        className="border border-green-600 rounded-full px-4 py-2 outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-green-500 hover:bg-green-400 border border-green-800 rounded-full py-2 font-semibold"
                    >
                        REGISTER
                    </button>
                </form>

                <p className="text-center mt-5">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-green-700 font-bold hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;