import { useState } from "react";
import { Menu, X, Home, BarChart3, Users, Package, Settings, LogOut, Bell, } from "lucide-react";
import { useNavigate } from "react-router-dom";

const menuItems = [
    { name: "Dashboard", icon: Home },
    { name: "Analytics", icon: BarChart3 },
    { name: "Users", icon: Users },
    { name: "Products", icon: Package },
    { name: "Settings", icon: Settings },
];

// const navigate = useNavigate();

const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // navigate("/login");
};

function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState("Dashboard");

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-slate-900 text-white">
                <div className="flex h-full items-center justify-between px-4 md:px-6">

                    {/* Left */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="rounded-lg p-2 hover:bg-slate-800 md:hidden"
                        >
                            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>

                        <h1 className="text-xl font-bold">
                            My Dashboard
                        </h1>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-5">
                        <button className="relative">
                            <Bell size={21} />

                            <span className="absolute -right-1 -top-1 flex h-2 w-2 rounded-full bg-red-500" />
                        </button>

                        <div className="hidden items-center gap-2 sm:flex">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600">
                                U
                            </div>

                            <span className="text-sm">
                                User
                            </span>
                        </div>
                    </div>

                </div>
            </nav>

            {/* Sidebar Overlay - Mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed left-0 top-16 z-40
          h-[calc(100vh-4rem)]
          w-64 bg-slate-950 text-white
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
            >
                <div className="flex h-full flex-col">

                    {/* Menu */}
                    <div className="flex-1 p-4">

                        <p className="mb-3 px-3 text-xs font-semibold uppercase text-slate-500">
                            Menu
                        </p>

                        <ul className="space-y-1">
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeMenu === item.name;

                                return (
                                    <li key={item.name}>
                                        <button
                                            onClick={() => {
                                                setActiveMenu(item.name);
                                                setSidebarOpen(false);
                                            }}
                                            className={`
                        flex w-full items-center gap-3 rounded-lg
                        px-3 py-3 text-sm font-medium
                        transition
                        ${isActive
                                                    ? "bg-blue-600 text-white"
                                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                                }
                      `}
                                        >
                                            <Icon size={20} />

                                            <span>
                                                {item.name}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>

                    </div>


                    {/* Logout */}
                    <div className="border-t border-slate-800 p-4">
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-400 hover:bg-slate-800">
                            <LogOut size={20} />
                            Logout
                        </button>
                    </div>

                </div>
            </aside>

            {/* Main Content */}
            <main className="pt-16 md:ml-64">

                <div className="p-4 md:p-6">

                    {/* Page Header */}
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">
                            {activeMenu}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Welcome to your {activeMenu.toLowerCase()} page.
                        </p>
                    </div>


                    {/* Content */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-semibold text-gray-800">
                            Dashboard Content
                        </h3>

                        <p className="mt-2 text-gray-500">
                            Your main page content goes here.
                        </p>
                    </div>

                </div>

            </main>

        </div>
    );
}
export default Layout
