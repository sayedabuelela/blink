import {z} from "zod";

export const registerSchema =
    z.object({
        username: z
            .string({invalid_type_error: "Username must be a string"})
            .trim()
            .min(3, {message: "Username must be at least 3 characters long"}),
        full_name: z
            .string({invalid_type_error: "Full name must be a string"})
            .trim()
            .min(8, {message: "Full name must be at least 8 characters long"}),
        email: z
            .string({invalid_type_error: "Email must be a string"})
            .trim()
            .email({message: "Please provide a valid email address"}),
        password: z
            .string({invalid_type_error: "Password must be a string"})
            .min(8, {message: "Password must be at least 8 characters long"}),
        confirmPassword: z.string({invalid_type_error: "Confirm Password must be a string"}),
        avatar: z.string().optional()
    })
        .refine((data) => data.password === data.confirmPassword, {
            message: "Passwords do not match",
            path: ["confirmPassword"], 
        });

export type RegisterBodyType = z.infer<typeof registerSchema>;
