"use client";

import React, { useState, useEffect } from 'react';
import { getUser, logout } from "@/lib/auth";
import { useRouter } from 'next/navigation';
import Loading from '@/components/Loading';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      const userData = await getUser();  // your function to fetch user

      setUser(userData);
      setLoading(false);
    }

    fetchUser();
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user, router]);

  if (loading) return <Loading />;

  const handleLogout = async () => {
      try {
        const logoutData = await logout();
        toast.success(logoutData.message);
      } catch (err: any) {
        toast.error("Logout failed:", err.message);
      } finally {
          // Clear token locally in case API failed
          localStorage.removeItem("authToken");
          router.push("/login");
      }
  };

  return (
    <div className="relative flex min-h-screen w-full bg-gray-50 dark:bg-[#101622] text-gray-800 dark:text-gray-200">
      {/* Sidebar */}
      <aside className="flex h-screen w-64 flex-col bg-white dark:bg-[#101622] dark:border-r dark:border-gray-800 p-4 transition-all duration-300">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB_v8Q1L9dh1ZDU5fOqYBnTQitqwPOsL3PzWEg90rYmhRXi4EdC0gFNsbERMr9W9QgYNyfG0_PJSkPDsimMpwQ-HWOcDT2M7TlVCUZdGFA9JfBLT5Qvbq05NFAEDOsWBsd5e4_T-93UsHyRGAGcTXK8S8Kn5TQWeClhLPiv46smCE44RuEW5Almv-IXiwewaDyN4Cs9hhcVocHiusKu6SKvQIwEwZEzCnC4hUwyYOoh9K_oVm3UJDBJwDfM87EDLi_vqMKzsQxd08Q")'}}
          />
          <div className="flex flex-col">
            <h1 className="text-[#0d121b] dark:text-white text-base font-bold leading-normal">LeadHire</h1>
            <p className="text-[#4c669a] dark:text-gray-400 text-sm font-normal leading-normal">Admin Panel</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 flex-grow">
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#135bec]/10 text-[#135bec]" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <p className="text-sm font-semibold leading-normal">Dashboard</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#135bec]/10 hover:text-[#135bec] transition-colors" href="#">
            <span className="material-symbols-outlined">group</span>
            <p className="text-sm font-medium leading-normal">Candidates</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#135bec]/10 hover:text-[#135bec] transition-colors" href="#">
            <span className="material-symbols-outlined">work</span>
            <p className="text-sm font-medium leading-normal">Jobs</p>
          </a>

          {/* Accordion Menu */}
          <details className="flex flex-col group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2 rounded-lg hover:bg-[#135bec]/10 hover:text-[#135bec] transition-colors">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined">admin_panel_settings</span>
                <p className="text-sm font-medium leading-normal">Access Management</p>
              </div>
              <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
            </summary>
            <div className="pl-6 mt-2 flex flex-col gap-2 border-l border-gray-200 dark:border-gray-700 ml-4">
              <a className="flex items-center gap-3 px-3 py-1 rounded-md text-sm text-gray-600 dark:text-gray-400 hover:bg-[#135bec]/10 hover:text-[#135bec] transition-colors" href="#">Users</a>
              <a className="flex items-center gap-3 px-3 py-1 rounded-md text-sm text-gray-600 dark:text-gray-400 hover:bg-[#135bec]/10 hover:text-[#135bec] transition-colors" href="#">Roles</a>
              <a className="flex items-center gap-3 px-3 py-1 rounded-md text-sm text-gray-600 dark:text-gray-400 hover:bg-[#135bec]/10 hover:text-[#135bec] transition-colors" href="#">Permissions</a>
            </div>
          </details>
        </nav>

        {/* Settings */}
        <div className="mt-auto">
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#135bec]/10 hover:text-[#135bec] transition-colors" href="#" onClick={handleLogout}>
            <span className="material-symbols-outlined">Logout</span>
            <p className="text-sm font-medium leading-normal">Logout</p>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-[#101622]/80 backdrop-blur-sm px-6">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-xl">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input 
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-gray-100 dark:bg-gray-800 border-transparent focus:border-[#135bec] focus:ring-[#135bec] focus:bg-white dark:focus:bg-[#101622] text-sm" 
              placeholder="Search candidates, jobs, users..." 
              type="text"
            />
          </div>

          {/* Toolbar Icons & Profile */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-[#135bec] dark:hover:text-white rounded-full hover:bg-[#135bec]/10 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-[#135bec] dark:hover:text-white rounded-full hover:bg-[#135bec]/10 transition-colors">
              <span className="material-symbols-outlined">language</span>
            </button>
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-[#135bec] dark:hover:text-white rounded-full hover:bg-[#135bec]/10 transition-colors">
              <span className="material-symbols-outlined">attach_money</span>
            </button>
            <div className="w-px h-6 bg-gray-200 dark:bg-gray-700"></div>
            <button className="flex items-center gap-2">
              <img 
                alt="Admin user avatar" 
                className="w-8 h-8 rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR3hdU3aJmuEznU4gjv7h21H9dnluiZKD8IosKd5dE6qg1pCjC7IJi5VDyNeu3bKyWn3yAsa_ml4vALG-nCtHd3we0Mn-8nVeK7osoChX1eOGVq69tdULSuuyOH6ilCA2eAjPaX5ir4SXU0jTDffxj2JehxluhSuehgGGrIuShiVwlaEtCQOYh9UrrVhGdpy1Ip2SYqViIA0li7MzylHFN5oJXutOD7jdO2BR-wX51Ybaa83SQpskQjHrfc9AA2gOLyffqYYHMTVw"
              />
              <div className="text-left hidden sm:block">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{ user?.data?.name }</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{ user?.data?.email }</p>
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 space-y-6">
          {/* Page Heading */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Welcome Back, { user?.data?.name }!</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Here's what's happening with your hiring process today.</p>
            </div>
            <button className="flex items-center justify-center gap-2 h-10 px-4 bg-[#135bec] text-white text-sm font-bold leading-normal rounded-lg hover:bg-[#135bec]/90 transition-colors">
              <span className="material-symbols-outlined text-base">add</span>
              <span className="truncate">Create New Job</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Active Job Postings</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">12</p>
              <p className="text-sm font-medium text-green-600 dark:text-green-500 flex items-center gap-1">
                <span className="material-symbols-outlined text-base">trending_up</span>
                <span>+5% this month</span>
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">New Applicants Today</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">34</p>
              <p className="text-sm font-medium text-green-600 dark:text-green-500 flex items-center gap-1">
                <span className="material-symbols-outlined text-base">trending_up</span>
                <span>+12% this week</span>
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Interviews Scheduled</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">8</p>
              <p className="text-sm font-medium text-red-600 dark:text-red-500 flex items-center gap-1">
                <span className="material-symbols-outlined text-base">trending_down</span>
                <span>-3% this week</span>
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">AI Usage Stats</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">75%</p>
              <p className="text-sm font-medium text-green-600 dark:text-green-500 flex items-center gap-1">
                <span className="material-symbols-outlined text-base">trending_up</span>
                <span>+2% efficiency</span>
              </p>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-800/50">
                  <tr>
                    <th className="px-6 py-3" scope="col">User</th>
                    <th className="px-6 py-3" scope="col">Action</th>
                    <th className="px-6 py-3" scope="col">Target</th>
                    <th className="px-6 py-3" scope="col">Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b dark:border-gray-800">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">Jane Doe</td>
                    <td className="px-6 py-4">Added new job</td>
                    <td className="px-6 py-4 text-[#135bec] font-semibold">Senior Frontend Developer</td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">5 minutes ago</td>
                  </tr>
                  <tr className="border-b dark:border-gray-800">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">AI Assistant</td>
                    <td className="px-6 py-4">Screened candidates</td>
                    <td className="px-6 py-4 text-[#135bec] font-semibold">UX/UI Designer Role</td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">1 hour ago</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">John Smith</td>
                    <td className="px-6 py-4">Updated user role</td>
                    <td className="px-6 py-4 text-[#135bec] font-semibold">Mark Johnson to 'Hiring Manager'</td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">3 hours ago</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}