import Link from "next/link";
import RegisterForm from "@/app/(auth)/register/components/RegisterForm";

const RegisterPage = () => {

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">Register</h2>

                <RegisterForm/>

                <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                    Do you have an account?
                    <Link className="text-indigo-600 hover:text-indigo-500 font-medium ml-2" href='/login'>Login</Link>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;
