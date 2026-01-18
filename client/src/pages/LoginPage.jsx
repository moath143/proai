import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const LoginPage = () => {
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin123');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // In a real app we'd use an env var for base URL, but for now relative path for proxy or direct
            // Vite proxy isn't set up yet, so let's check. Default concurrent setup usually expects proxy or CORS.
            // I added cors to server, so direct localhost:8000 is fine if I specify full URL.
            const response = await axios.post(
                'http://localhost:8000/api/auth/login',
                { username, password });

            console.log(response.data);

            if (response.data.success) {
                login({ username, password });
                navigate('/');
            }
        } catch (err) {
            setError(t('invalid_credentials') || 'Invalid credentials'); // Add translation key later or fallback
            console.error(err);
        }
    };

    const toggleLang = () => {
        const newLang = i18n.language === 'ar' ? 'en' : 'ar';
        i18n.changeLanguage(newLang);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-dark-bg transition-colors duration-300">
            <div className="absolute top-4 right-4">
                <button onClick={toggleLang} className="px-3 py-1 bg-white dark:bg-dark-card rounded shadow text-sm">
                    {i18n.language === 'ar' ? 'English' : 'العربية'}
                </button>
            </div>

            <div className="bg-white dark:bg-dark-card p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-200 dark:border-gray-700">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary mb-2">Student System</h1>
                    <p className="text-gray-500 dark:text-gray-400">{t('login')}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-zinc-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="Enter username"
                            dir="ltr"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-zinc-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="Enter password"
                            dir="ltr"
                        />
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 py-2 rounded">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        {t('login')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
