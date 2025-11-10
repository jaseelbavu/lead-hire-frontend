"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation"; // 👈 import router

export default function SignupPage() {
  const router = useRouter(); // 👈 initialize
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    role: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/Account/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(result.message || "Account created successfully!");

        // 👇 Redirect to admin dashboard
        setTimeout(() => {
          router.push("/admin/dashboard");
        }, 1000);
      } else {
        setMessage(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      setMessage("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-[#1E293B] dark:text-slate-200 min-h-screen flex flex-col">
      <div className="flex-grow min-h-screen lg:grid lg:grid-cols-2">
        {/* Left Illustration */}
        <div className="relative hidden lg:flex items-center justify-center bg-gradient-to-br from-[#818CF8] to-[#2563EB]">
          <div className="absolute inset-0 bg-primary opacity-20" />
          <div className="relative w-full max-w-md p-12 text-white">
            <div className="flex items-center gap-4 mb-8">
              <div className="size-8">
                <span className="material-symbols-outlined text-2xl">auto_awesome</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight">LeadHire</h2>
            </div>
            <h1 className="text-5xl font-black leading-tight tracking-tighter mb-4">
              Unlock Smarter Hiring.
            </h1>
            <p className="text-lg text-white/80">
              Join us to find the best talent, faster. Our AI-powered platform streamlines
              your recruitment process from start to finish.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="flex flex-col items-center justify-center w-full bg-background-light dark:bg-background-dark p-6 sm:p-8 lg:p-12">
          <div className="w-full max-w-md space-y-8">
            {/* Mobile Header */}
            <header className="flex items-center gap-4 text-slate-800 dark:text-white lg:hidden">
              <div className="size-6">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M24 0.757L47.243 24 24 47.243 0.757 24 24 0.757ZM21 35.757V12.243L9.243 24 21 35.757Z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold tracking-tight">AI Hiring Platform</h2>
            </header>

            <div>
              <h1 className="text-4xl font-black leading-tight tracking-tighter text-[#1E293B] dark:text-slate-100">
                Create Your Account
              </h1>
              <p className="text-base text-slate-500 dark:text-slate-400 mt-2">
                Join us to find the best talent, faster.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                <label className="flex flex-col">
                  <p className="text-sm font-medium pb-2 text-[#1E293B] dark:text-slate-200">
                    First Name
                  </p>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter your first name"
                    className="form-input h-12 rounded-lg bg-background-light dark:bg-slate-800 dark:border-slate-700 text-[#1E293B] dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base"
                  />
                </label>

                <label className="flex flex-col">
                  <p className="text-sm font-medium pb-2 text-[#1E293B] dark:text-slate-200">
                    Last Name
                  </p>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter your last name"
                    className="form-input h-12 rounded-lg bg-background-light dark:bg-slate-800 dark:border-slate-700 text-[#1E293B] dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base"
                  />
                </label>
              </div>

              {/* Email */}
              <label className="flex flex-col">
                <p className="text-sm font-medium pb-2 text-[#1E293B] dark:text-slate-200">
                  Email
                </p>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="form-input h-12 rounded-lg bg-background-light dark:bg-slate-800 dark:border-slate-700 text-[#1E293B] dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base"
                />
              </label>

              {/* Phone */}
              <label className="flex flex-col">
                <p className="text-sm font-medium pb-2 text-[#1E293B] dark:text-slate-200">
                  Phone Number (Optional)
                </p>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="form-input h-12 rounded-lg bg-background-light dark:bg-slate-800 dark:border-slate-700 text-[#1E293B] dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base"
                />
              </label>

              {/* Role */}
              <label className="flex flex-col">
                <p className="text-sm font-medium pb-2 text-[#1E293B] dark:text-slate-200">
                  Your Role
                </p>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="form-input form-select h-12 rounded-lg bg-background-light dark:bg-slate-800 dark:border-slate-700 text-[#1E293B] dark:text-slate-200 px-4 text-base"
                >
                  <option value="">Select your role</option>
                  <option>Recruiter</option>
                  <option>Hiring Manager</option>
                  <option>Talent Acquisition Lead</option>
                  <option>Administrator</option>
                </select>
              </label>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-lg bg-primary h-12 px-6 text-base font-bold text-white shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-colors"
              >
                Create Account
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-sm text-slate-500 dark:text-slate-400">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
