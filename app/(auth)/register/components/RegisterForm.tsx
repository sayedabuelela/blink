"use client";
import React, {useEffect, useState} from 'react';
import useAuth from "@/app/api/auth/hooks/useAuth";
import {registerSchema} from "@/app/api/auth/register/schema";

const RegisterForm = () => {

    const {register, isLoading, serverError, errors: serverErrors} = useAuth();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        full_name: "",
    });
    const [errors, setErrors] = useState<Record<string, string[] | string>>({});
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (serverErrors) {
            setErrors(serverErrors);
        }
    }, [serverErrors]);

    useEffect(() => {
        if (serverError) {
            setError(serverError);
        }
    }, [serverError]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        console.log("formData", formData);
        const validation = registerSchema.safeParse(formData);
        console.log("validation", validation?.error?.errors);
        if (!validation.success) {
            setErrors(validation.error.flatten().fieldErrors);
            return;
        }
        await register(formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
                <label
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Username</label>
                <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                />
                {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full
                    name</label>
                <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="Full name"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                />
                {errors.full_name && <p className="text-red-500 text-sm">{errors.full_name}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="your@email.com"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <div>
                <label
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                <input
                    type="password"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="••••••••"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                />
                {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>

            <div>
                <label
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password
                    confirmation</label>
                <input
                    type="password"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="••••••••"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />
                {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
                className="w-full bg-indigo-600  hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors">
                Register
            </button>
        </form>
    );
};

export default RegisterForm;
