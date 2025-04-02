import {z} from "zod";

const newBlinkSchema = z.object({
    content: z.string({invalid_type_error: "Content field must be a string"}).trim().min(3, {message: "Content field is required",}),
}).required();

export default newBlinkSchema;

