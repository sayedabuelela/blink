import {ZodSchema} from 'zod';
import {NextRequest, NextResponse} from "next/server";

export const withValidation = (
    schema: ZodSchema<any>,
    handler: (req: NextRequest) => Promise<NextResponse>
) => {
    return async (req: NextRequest) => {
        const validation = schema.safeParse(await req.json());

        if (!validation.success) {
            return NextResponse.json({errors: validation.error.flatten().fieldErrors}, {status: 400});
        }

        (req as any).validatedData = validation.data;
        return handler(req);
    };
};
