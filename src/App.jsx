import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Manager from "./components/Manager";
import Navbar from "./components/Navbar";

const ProtectedRoute = ({ children }) => {
    const currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

const App = () => {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/manager"
                    element={
                        <ProtectedRoute>
                            <Manager />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
};

export default App;


