import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
// We'll use lucide-react icons
import { LayoutDashboard, Users, CreditCard, Archive, LogOut, Moon, Sun, Menu, X } from 'lucide-react';

const Layout = () => {
    const { t, i18n } = useTranslation();
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    // Handle Dark Mode
    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
    };

    // Handle Logout
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { path: '/', icon: <LayoutDashboard size={20} />, label: t('dashboard') },
        { path: '/students', icon: <Users size={20} />, label: t('students') },
        { path: '/financials', icon: <CreditCard size={20} />, label: t('financials') },
        { path: '/archive', icon: <Archive size={20} />, label: t('archive') },
    ];

    const toggleLang = () => {
        const newLang = i18n.language === 'ar' ? 'en' : 'ar';
        i18n.changeLanguage(newLang);
        // RTL handling
        document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = newLang;
    };

    return (
        <div className={`min-h-screen bg-gray-50 dark:bg-dark-bg flex transition-colors duration-300 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`} dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>

            {/* Sidebar Overlay for Mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed md:static inset-y-0 start-0 z-30 w-64 bg-white dark:bg-dark-card border-e border-gray-200 dark:border-gray-700 transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : i18n.language === 'ar' ? 'translate-x-full md:translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
                <div className="h-full flex flex-col">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                        <h1 className="text-xl font-bold text-primary">EduManage</h1>
                        <button onClick={() => setSidebarOpen(false)} className="md:hidden">
                            <X size={24} />
                        </button>
                    </div>

                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)} // Close on mobile click
                                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${isActive
                                        ? 'bg-primary/10 text-primary dark:bg-primary/20'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}
                `}
                            >
                                {item.icon}
                                <span className="font-medium">{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                        <button
                            onClick={toggleDarkMode}
                            className="w-full flex items-center gap-3 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                        </button>

                        <button
                            onClick={toggleLang}
                            className="w-full flex items-center gap-3 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                        >
                            <span className="text-xl font-bold w-5 text-center">{i18n.language === 'ar' ? 'En' : 'ع'}</span>
                            <span>{i18n.language === 'ar' ? 'English' : 'العربية'}</span>
                        </button>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                        >
                            <LogOut size={20} />
                            <span>{t('logout')}</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Mobile Header */}
                <header className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-gray-700 p-4 flex md:hidden items-center justify-between">
                    <button onClick={() => setSidebarOpen(true)}>
                        <Menu size={24} className="text-gray-600 dark:text-gray-300" />
                    </button>
                    <span className="font-bold text-primary">EduManage</span>
                    <div className="w-6"></div> {/* Spacer */}
                </header>

                <div className="flex-1 overflow-auto p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
