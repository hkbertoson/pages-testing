import type { APIRoute } from "astro";

export const GET: APIRoute = async (ctx) => {
    const SUPER_SECRET_KEY = ctx.locals.runtime.env.SUPER_SECRET_KEY

    return new Response(SUPER_SECRET_KEY, {
        headers: { "Content-Type": "application/json" },
    });
}