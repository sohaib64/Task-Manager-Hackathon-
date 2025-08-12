import { useState } from "react";
import {
  CheckSquare,
  Menu,
  Plus,
  List,
  Calendar,
  BarChart3,
  Clock,
  Target,
  X
} from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import ProfileMenu from "@/components/profile-menu";

const menuItems = [
  { title: "Add Task", url: "add-task", icon: Plus },
];

export default function Dashboard({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100 dark:from-gray-900 dark:via-slate-800 dark:to-zinc-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-slate-400/20 to-gray-600/20 dark:from-slate-500/10 dark:to-gray-700/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-gray-400/20 to-zinc-600/20 dark:from-gray-500/10 dark:to-zinc-700/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-delay"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-slate-300/10 to-gray-400/10 dark:from-slate-400/5 dark:to-gray-500/5 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse"></div>
      </div>

      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-72 bg-white/80 dark:bg-gray-800/90 backdrop-blur-xl shadow-2xl border-r border-gray-200/50 dark:border-gray-700/50">
          <div className="flex flex-col h-full w-full">
            {/* Logo Section */}
            <div className="flex items-center gap-4 px-6 py-8 border-b border-gray-200/50 dark:border-gray-700/50">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-700 via-gray-800 to-zinc-900 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-110 transition-all duration-300 hover:rotate-3">
                <CheckSquare className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 via-gray-700 to-zinc-800 bg-clip-text text-transparent dark:from-slate-200 dark:via-gray-300 dark:to-zinc-200">
                Task Manager
              </h1>
            </div>

            {/* Navigation Menu */}
            <div className="px-4 py-6 space-y-3 flex-1">
              {menuItems.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  className="group flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gradient-to-r hover:from-slate-50 hover:to-gray-100 dark:hover:from-slate-800/50 dark:hover:to-gray-700/50 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] transform border border-transparent hover:border-gray-200/50 dark:hover:border-gray-600/50"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-gray-200 dark:from-slate-700 dark:to-gray-600 flex items-center justify-center group-hover:from-slate-200 group-hover:to-gray-300 dark:group-hover:from-slate-600 dark:group-hover:to-gray-500 transition-all duration-300 shadow-md">
                    <item.icon size={18} className="text-slate-700 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors duration-300" />
                  </div>
                  <span className="font-semibold text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300 text-base">
                    {item.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl shadow-2xl transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:hidden border-r border-gray-200/50 dark:border-gray-700/50`}>
          <div className="flex flex-col h-full">
            {/* Mobile Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-slate-700 via-gray-800 to-zinc-900 rounded-2xl flex items-center justify-center shadow-lg">
                  <CheckSquare className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-slate-800 via-gray-700 to-zinc-800 bg-clip-text text-transparent dark:from-slate-200 dark:via-gray-300 dark:to-zinc-200">
                  Task Manager
                </h1>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                <X size={20} className="text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* Mobile Navigation */}
            <div className="px-4 py-6 space-y-3 flex-1 overflow-y-auto">
              {menuItems.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  onClick={() => setSidebarOpen(false)}
                  className="group flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gradient-to-r hover:from-slate-50 hover:to-gray-100 dark:hover:from-slate-800/50 dark:hover:to-gray-700/50 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-200/50 dark:hover:border-gray-600/50"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-gray-200 dark:from-slate-700 dark:to-gray-600 flex items-center justify-center group-hover:from-slate-200 group-hover:to-gray-300 dark:group-hover:from-slate-600 dark:group-hover:to-gray-500 transition-all duration-300 shadow-md">
                    <item.icon size={18} className="text-slate-700 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors duration-300" />
                  </div>
                  <span className="font-semibold text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">
                    {item.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:ml-72">
          {/* Top Header */}
          <div className="px-6 py-4 flex justify-between items-center w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-3 rounded-xl bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-800 dark:to-gray-700 hover:from-slate-100 hover:to-gray-200 dark:hover:from-slate-700 dark:hover:to-gray-600 transition-all duration-300 hover:shadow-lg hover:scale-105 transform lg:hidden border border-gray-200/50 dark:border-gray-600/50"
              >
                <Menu size={20} className="text-slate-700 dark:text-slate-300" />
              </button>
              <div className="text-center">
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-slate-800 via-gray-700 to-zinc-800 bg-clip-text text-transparent dark:from-slate-200 dark:via-gray-300 dark:to-zinc-200">
                  My Tasks
                </h1>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-800 dark:to-gray-700 hover:from-slate-100 hover:to-gray-200 dark:hover:from-slate-700 dark:hover:to-gray-600 transition-all duration-300 hover:shadow-lg border border-gray-200/50 dark:border-gray-600/50">
                <ModeToggle />
              </div>
              <div className="rounded-xl bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-800 dark:to-gray-700 hover:from-slate-100 hover:to-gray-200 dark:hover:from-slate-700 dark:hover:to-gray-600 transition-all duration-300 hover:shadow-lg border border-gray-200/50 dark:border-gray-600/50">
                <ProfileMenu />
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-6 flex-1">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 hover:shadow-3xl transition-all duration-500 min-h-[calc(100vh-140px)]">
              <div className="text-gray-900 dark:text-gray-100 w-full overflow-hidden">
                {children || (
                  <div className="space-y-8">
                    {/* Welcome Section */}
                    <div className="text-center mb-12">
                      <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-slate-800 via-gray-700 to-zinc-800 bg-clip-text text-transparent dark:from-slate-200 dark:via-gray-300 dark:to-zinc-200">
                        Welcome to Your Workspace
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                        Stay organized and boost your productivity with our intuitive task management system
                      </p>
                    </div>

                    {/* Quick Action Card */}
                    <div className="flex justify-center">
                      <a 
                        href="add-task"
                        className="w-full max-w-lg p-8 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-800/50 dark:to-gray-700/50 rounded-3xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl cursor-pointer group block border border-gray-200/50 dark:border-gray-600/50 hover:border-gray-300/50 dark:hover:border-gray-500/50"
                      >
                        <div className="flex items-center gap-6 mb-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-slate-700 via-gray-800 to-zinc-900 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-xl group-hover:rotate-3">
                            <Plus size={32} className="text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-2xl mb-1">
                              Create Your First Task
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                              Get started by adding a new task
                            </p>
                          </div>
                        </div>
                        <div className="bg-gradient-to-r from-slate-100 to-gray-200 dark:from-slate-700 dark:to-gray-600 rounded-2xl p-4 group-hover:from-slate-200 group-hover:to-gray-300 dark:group-hover:from-slate-600 dark:group-hover:to-gray-500 transition-all duration-300">
                          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                            ✨ Set deadlines and priorities<br/>
                            📝 Add detailed descriptions<br/>
                            🎯 Track your progress
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(1deg); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-1deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}