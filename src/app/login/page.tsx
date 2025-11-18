"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getUser, login } from "@/lib/auth";
import { useRouter } from "next/navigation";
import Loading from "@/components/Loading";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
        const userData = await getUser();  // your function to fetch user

        setUser(userData);
        setLoading(false);
    }

    fetchUser();
  }, []);
  
  useEffect(() => {
    if (!loading && user) {
        router.push("/admin/dashboard");
    }
  }, [loading, user, router]);
  
  if (loading) return <Loading />;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login(userName, password);
      router.push("/admin/dashboard");
      toast.success("Logged in successfully");
    } catch (err: any) {
      toast.error("Login failed:", err.message);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-hidden font-display">
      <div className="layout-container flex h-full w-full grow flex-col">
        <div className="flex flex-1 items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
          <div className="layout-content-container grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
            
            {/* Left Image Section */}
            <div className="hidden lg:flex w-full h-full items-center justify-center">
              <div
                className="w-full aspect-[4/5] rounded-xl bg-center bg-no-repeat bg-cover"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBeyIq7beRJZu4giGuhfSFxtGsRlXscLlDW8g-TvpPAb7F651MBzL3pVaa6wPJRze_zITzoBSGXxfJYrX2qFFQqOgEVkmTstDoGtixFvYz_2I8dSLHMJUxqXm7st8crVsWIq0KHMqjxsvRJESZvPI6V9Q9qgL14QhBrGBgKs2Go5n_ubtyCyRBgKBR96G7-hhBkpik9jp33KGA8l4AP_OzOR67GbRlgPlrjzAy4NajdSvjNfXMkHXumSFUtKg3opj277WeubGVWCgk")',
                }}
              />
            </div>

            {/* Right Login Form */}
            <div className="flex w-full flex-col items-center justify-center">
              <div className="flex w-full max-w-md flex-col items-start space-y-6">
                {/* Logo and Title */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-2xl">auto_awesome</span>
                  </div>
                  <p className="text-xl font-bold text-gray-800 dark:text-gray-200">LeadHire</p>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Welcome Back
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                  Please enter your details to sign in.
                </p>

                {/* Form */}
                <form onSubmit={handleLogin} className="w-full space-y-4">
                  <label className="flex flex-col flex-1">
                    <p className="pb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                      User Name
                    </p>
                    <input
                      type="email"
                      name="userName"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Enter user name"
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-300 bg-background-light py-3 px-4 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-gray-700 dark:bg-background-dark dark:text-white dark:placeholder:text-gray-500"
                    />
                  </label>

                  <label className="flex flex-col flex-1">
                    <div className="flex items-center justify-between pb-2">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</p>
                      <Link href="#" className="text-sm font-medium text-primary hover:underline">
                        Forgot Password?
                      </Link>
                    </div>

                    <div className="flex w-full flex-1 items-stretch rounded-lg">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={password}
                         onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg border border-gray-300 bg-background-light py-3 pl-4 pr-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-gray-700 dark:bg-background-dark dark:text-white dark:placeholder:text-gray-500"
                      />
                      <button
                        type="button"
                        aria-label="Toggle password visibility"
                        onClick={() => setShowPassword(!showPassword)}
                        className="flex items-center justify-center rounded-r-lg border border-l-0 border-gray-300 bg-background-light px-3 text-gray-500 hover:text-gray-700 dark:border-gray-700 dark:bg-background-dark dark:text-gray-400 dark:hover:text-gray-200"
                      >
                        <span className="material-symbols-outlined text-xl">
                          {showPassword ? "visibility_off" : "visibility"}
                        </span>
                      </button>
                    </div>
                  </label>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center rounded-lg bg-primary py-3 px-4 text-base font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark"
                  >
                    Log In
                  </button>
                </form>

                <p className="w-full text-center text-sm text-gray-500 dark:text-gray-400">
                  Don&apos;t have an account?{" "}
                  <Link href="/register" className="font-semibold text-primary hover:underline">
                    Sign Up
                  </Link>
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
