import {useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";
import {LoginBodyType} from "@/app/api/auth/login/schema";
import {RegisterBodyType} from "@/app/api/auth/register/schema";

const useAuth = () => {
    const [isLoading, setLoading] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const router = useRouter();
    const searchParams = useSearchParams();

    const authRequest = async (url: string, body: LoginBodyType | RegisterBodyType) => {
        
        
        const response = await fetch(url, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(body),
        });
        
        return response;
    };

    const handleResponse = async (res: Response) => {
        const responseBody = await res.json();
         
        const {data, errors} = responseBody;

        if (!res.ok) {
            
            setErrors(errors || {});
            setServerError(errors);
            throw new Error(errors ? JSON.stringify(errors) : "Invalid request");
        }

        return data;
    };

    const register = async (body: RegisterBodyType) => {
        setLoading(true);
        setServerError(null);
        setErrors({});
        try {
            const res = await authRequest("/api/auth/register", body);
            await handleResponse(res);
            
            const callbackUrl = searchParams.get("callbackUrl") || "/";
            router.push(callbackUrl);
        } catch (err) {
            if (err instanceof Error) {
                console.error("Error:", JSON.stringify(err, null, 2));
                setServerError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    const login = async (body: LoginBodyType) => {
        setLoading(true);
        setServerError(null);
        try {
            const res = await authRequest("/api/auth/login", body);
            await handleResponse(res);
            const callbackUrl = searchParams.get("callbackUrl") || "/";
            router.push(callbackUrl);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setServerError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        setServerError(null);
        try {
            const res = await fetch("/api/auth/logout", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
            });
            await handleResponse(res);
            router.push('/login');
        } catch (err: unknown) {
            if (err instanceof Error) {

                setServerError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };
    return {register, login, logout, isLoading, serverError, errors};
};

export default useAuth;
