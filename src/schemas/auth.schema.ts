import z from "zod";

export const registerInputValidations = z.object({
    username: z.string(),
    email: z.string(),
    password: z.string()
})