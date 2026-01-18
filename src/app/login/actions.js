"use server";

import { cookies } from "next/headers";

export async function login(formData) {
    const email = formData.get("email");
    const password = formData.get("password");

    if (email === "admin@test.com" && password === "123456") {
        cookies().set("auth", "true", { httpOnly: true });
        return { success: true };
    }

    return { success: false };
}
