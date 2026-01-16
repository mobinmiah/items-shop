"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const MOCK_USER = {
    email: "user@example.com",
    password: "123456",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      // Store session in cookie
      Cookies.set("user-session", JSON.stringify({ email }), { expires: 1 });
      router.push("/add-item");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center bg-base-200 py-12">
      <div className="card w-full max-w-md p-8 shadow-lg bg-base-100">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              placeholder="user@example.com"
              className="input input-bordered w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              placeholder="123456"
              className="input input-bordered w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="btn btn-primary w-full mt-2">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
