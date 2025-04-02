import {z} from "zod";

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
}).required();

export type LoginBodyType = z.infer<typeof loginSchema>;
