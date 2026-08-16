import React, { useRef, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
    const ref = useRef(null);
    const passwordRef = useRef(null);

    const [form, setForm] = useState({
        site: "",
        username: "",
        password: "",
    });

    const [passwordArray, setPasswordArray] = useState([]);
    const [editId, setEditId] = useState(null);

    // Load passwords from localStorage
    useEffect(() => {
        const currentUser = JSON.parse(
            localStorage.getItem("currentUser")
        );

        if (!currentUser) return;

        const storageKey = `passwords_${currentUser.id}`;

        const passwords = localStorage.getItem(storageKey);

        if (passwords) {
            try {
                const parsedPasswords = JSON.parse(passwords);

                if (Array.isArray(parsedPasswords)) {
                    setPasswordArray(parsedPasswords);
                }
            } catch (error) {
                console.error("Error loading passwords:", error);
                localStorage.removeItem(storageKey);
            }
        }
    }, []);

    // Copy text
    const copyText = (text) => {
        navigator.clipboard
            .writeText(text)
            .then(() => {
                toast.success("Copied to clipboard!", {
                    position: "top-right",
                });
            })
            .catch((error) => {
                console.error("Copy failed:", error);
                toast.error("Failed to copy!");
            });
    };

    // Show/hide password
    const showPassword = () => {
        if (!passwordRef.current || !ref.current) return;

        if (passwordRef.current.type === "password") {
            passwordRef.current.type = "text";
            ref.current.src = "eyecross.png";
        } else {
            passwordRef.current.type = "password";
            ref.current.src = "eye.png";
        }
    };

    // Save or update password
    // Save or update password
    const savePassword = () => {
        if (
            form.site.trim().length > 3 &&
            form.username.trim().length > 3 &&
            form.password.trim().length > 3
        ) {
            // Get logged-in user
            const currentUser = JSON.parse(
                localStorage.getItem("currentUser")
            );

            if (!currentUser) {
                toast.error("Please login first!");
                return;
            }

            // User-specific storage key
            const storageKey = `passwords_${currentUser.id}`;

            let updatedPasswords;

            if (editId) {
                // Update existing password
                updatedPasswords = passwordArray.map((item) =>
                    item.id === editId
                        ? {
                            ...form,
                            id: editId,
                        }
                        : item
                );

                toast.success("Password updated successfully!");
            } else {
                // Add new password
                const newPassword = {
                    ...form,
                    id: uuidv4(),
                };

                updatedPasswords = [
                    ...passwordArray,
                    newPassword,
                ];

                toast.success("Password saved successfully!");
            }

            // Update React state
            setPasswordArray(updatedPasswords);

            // Save for current user only
            localStorage.setItem(
                storageKey,
                JSON.stringify(updatedPasswords)
            );

            // Reset form
            setForm({
                site: "",
                username: "",
                password: "",
            });

            setEditId(null);

            // Reset password visibility
            if (passwordRef.current) {
                passwordRef.current.type = "password";
            }

            if (ref.current) {
                ref.current.src = "eye.png";
            }
        } else {
            toast.error(
                "Please enter a valid site, username and password!"
            );
        }
    };

    // Delete password
    const deletePassword = (id) => {
        const confirmDelete = window.confirm(
            "Do you really want to delete this item?"
        );

        if (confirmDelete) {
            const updatedPasswords = passwordArray.filter(
                (item) => item.id !== id
            );

            setPasswordArray(updatedPasswords);

            localStorage.setItem(
                "passwords",
                JSON.stringify(updatedPasswords)
            );

            toast.success("Password deleted successfully!");
        }
    };

    // Edit password
    const editPassword = (id) => {
        const password = passwordArray.find((item) => item.id === id);

        if (!password) {
            toast.error("Password not found!");
            return;
        }

        console.log("Editing password with id", id);

        setForm({
            site: password.site ?? "",
            username: password.username ?? "",
            password: password.password ?? "",
        });

        setEditId(id);

        toast.info("Edit mode enabled!");
    };

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // Cancel edit
    const cancelEdit = () => {
        setForm({
            site: "",
            username: "",
            password: "",
        });

        setEditId(null);

        if (passwordRef.current) {
            passwordRef.current.type = "password";
        }

        if (ref.current) {
            ref.current.src = "eye.png";
        }

        toast.info("Edit cancelled");
    };

    return (
        <>
            {/* Single Toast Container */}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="absolute inset-0 z-[-2] h-screen w-screen rotate-180 transform"></div>

            <div className="p-2 md:px-0 md:mycontainer min-h-[88.2vh]">
                {/* Heading */}
                <h1 className="text-2xl font-bold text-center">
                    <span className="text-green-500">&lt;</span>
                    Pass
                    <span className="text-green-500">OP&gt;</span>
                </h1>

                <p className="text-xl text-green-800 text-center">
                    Your own password manager
                </p>

                {/* Form */}
                <div className="flex flex-col p-4 text-black gap-8 items-center">
                    <input
                        value={form.site}
                        onChange={handleChange}
                        placeholder="Enter the website URL"
                        className="rounded-full border border-green-600 w-full p-4 py-1"
                        type="text"
                        name="site"
                        id="site"
                    />

                    <div className="flex flex-col md:flex-row w-full justify-between gap-3">
                        <input
                            value={form.username}
                            onChange={handleChange}
                            placeholder="Enter Username"
                            className="rounded-full border border-green-600 w-full p-4 py-1"
                            type="text"
                            name="username"
                            id="username"
                        />

                        <div className="relative w-full">
                            <input
                                ref={passwordRef}
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                className="rounded-full border border-green-600 w-full p-4 py-1"
                                type="password"
                                name="password"
                                id="password"
                            />

                            <span
                                className="absolute right-1 top-1 cursor-pointer"
                                onClick={showPassword}
                            >
                                <img
                                    ref={ref}
                                    className="p-1"
                                    width={26}
                                    src="eye.png"
                                    alt="Show password"
                                />
                            </span>
                        </div>
                    </div>

                    {/* Save / Update button */}
                    <div className="flex gap-3">
                        <button
                            onClick={savePassword}
                            className="flex justify-center items-center gap-3 border border-green-800 bg-green-400 rounded-full px-4 py-2 w-fit hover:bg-green-200"
                        >
                            <lord-icon
                                src="https://cdn.lordicon.com/jgnvfzqg.json"
                                trigger="hover"
                            ></lord-icon>

                            {editId
                                ? "UPDATE PASSWORD"
                                : "SAVE PASSWORD"}
                        </button>

                        {editId && (
                            <button
                                onClick={cancelEdit}
                                className="border border-red-700 bg-red-400 rounded-full px-4 py-2 hover:bg-red-300"
                            >
                                CANCEL
                            </button>
                        )}
                    </div>
                </div>

                {/* Password List */}
                <div className="passwords">
                    <h2 className="font-bold text-2xl py-4">
                        Your passwords
                    </h2>

                    {passwordArray.length === 0 && (
                        <div>No Passwords saved</div>
                    )}

                    {passwordArray.length !== 0 && (
                        <div className="overflow-x-auto">
                            <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                                <thead className="bg-green-700 text-white">
                                    <tr>
                                        <th className="py-2">Site</th>
                                        <th className="py-2">Username</th>
                                        <th className="py-2">Password</th>
                                        <th className="py-2">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="bg-green-100">
                                    {passwordArray.map((item) => (
                                        <tr key={item.id}>
                                            {/* Site */}
                                            <td className="py-2 border border-white text-center">
                                                <div className="flex items-center justify-center">
                                                    <a
                                                        href={
                                                            item.site.startsWith(
                                                                "http"
                                                            )
                                                                ? item.site
                                                                : `https://${item.site}`
                                                        }
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        {item.site}
                                                    </a>

                                                    <div
                                                        className="size-7 cursor-pointer"
                                                        onClick={() =>
                                                            copyText(item.site)
                                                        }
                                                    >
                                                        <lord-icon
                                                            style={{
                                                                width: "25px",
                                                                height: "25px",
                                                                paddingTop:
                                                                    "3px",
                                                                paddingLeft:
                                                                    "3px",
                                                            }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover"
                                                        ></lord-icon>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Username */}
                                            <td className="py-2 border border-white text-center">
                                                <div className="flex items-center justify-center">
                                                    <span>
                                                        {item.username}
                                                    </span>

                                                    <div
                                                        className="size-7 cursor-pointer"
                                                        onClick={() =>
                                                            copyText(
                                                                item.username
                                                            )
                                                        }
                                                    >
                                                        <lord-icon
                                                            style={{
                                                                width: "25px",
                                                                height: "25px",
                                                                paddingTop:
                                                                    "3px",
                                                                paddingLeft:
                                                                    "3px",
                                                            }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover"
                                                        ></lord-icon>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Password */}
                                            <td className="py-2 border border-white text-center w-32">
                                                <div className="flex items-center justify-center">
                                                    <span>
                                                        {item.password}
                                                    </span>

                                                    <div
                                                        className="size-7 cursor-pointer"
                                                        onClick={() =>
                                                            copyText(
                                                                item.password
                                                            )
                                                        }
                                                    >
                                                        <lord-icon
                                                            style={{
                                                                width: "25px",
                                                                height: "25px",
                                                                paddingTop:
                                                                    "3px",
                                                                paddingLeft:
                                                                    "3px",
                                                            }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover"
                                                        ></lord-icon>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Actions */}
                                            <td className="py-2 border border-white text-center">
                                                <div className="flex justify-center items-center gap-2 ">
                                                    <button
                                                        type="button"
                                                        className="cursor-pointer p-1 rounded hover:bg-amber-200"
                                                        onClick={() => editPassword(item.id)}
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="25"
                                                            height="25"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M12 20h9" />
                                                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                                        </svg>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="cursor-pointer p-1 rounded hover:bg-red-200"
                                                        onClick={() => deletePassword(item.id)}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="20" height="20" viewBox="0 0 50 50">
                                                            <path d="M 21 0 C 19.354545 0 18 1.3545455 18 3 L 18 5 L 10.15625 5 A 1.0001 1.0001 0 0 0 9.8378906 5 L 8 5 A 1.0001 1.0001 0 1 0 8 7 L 9.0859375 7 L 12.705078 47.5 L 12.707031 47.509766 C 12.857262 48.862232 13.981872 50 15.400391 50 L 34.599609 50 C 36.018128 50 37.142691 48.862266 37.292969 47.509766 L 37.294922 47.5 L 40.914062 7 L 42 7 A 1.0001 1.0001 0 1 0 42 5 L 40.173828 5 A 1.0001 1.0001 0 0 0 39.841797 5 L 32 5 L 32 3 C 32 1.3545455 30.645455 0 29 0 L 21 0 z M 21 2 L 29 2 C 29.554545 2 30 2.4454545 30 3 L 30 5 L 20 5 L 20 3 C 20 2.4454545 20.445455 2 21 2 z M 11.09375 7 L 18.832031 7 A 1.0001 1.0001 0 0 0 19.158203 7 L 30.832031 7 A 1.0001 1.0001 0 0 0 31.158203 7 L 38.90625 7 L 35.306641 47.289062 C 35.256918 47.736563 34.981091 48 34.599609 48 L 15.400391 48 C 15.018909 48 14.743082 47.736563 14.693359 47.289062 L 11.09375 7 z M 18.984375 9.9863281 A 1.0001 1.0001 0 0 0 18 11 L 18 44 A 1.0001 1.0001 0 1 0 20 44 L 20 11 A 1.0001 1.0001 0 0 0 18.984375 9.9863281 z M 24.984375 9.9863281 A 1.0001 1.0001 0 0 0 24 11 L 24 44 A 1.0001 1.0001 0 1 0 26 44 L 26 11 A 1.0001 1.0001 0 0 0 24.984375 9.9863281 z M 30.984375 9.9863281 A 1.0001 1.0001 0 0 0 30 11 L 30 44 A 1.0001 1.0001 0 1 0 32 44 L 32 11 A 1.0001 1.0001 0 0 0 30.984375 9.9863281 z"></path>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Manager;