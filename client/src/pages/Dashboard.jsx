import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Users, BookOpen, DollarSign, Archive } from 'lucide-react';

const Dashboard = () => {
    const { t } = useTranslation();
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalSessions: 0, // Mock or fetch if needed
        totalDues: 0,
        archivedCount: 0 // Mock or fetch
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // For MVP, we might need a dedicated stats endpoint or just fetch all students and calc
            // Let's use /api/students and Client-side calc for simplicity as per MVP scope
            // Or better, add a /api/dashboard/stats endpoint later. 
            // Current routes: GET /api/students returns all.

            const response = await axios.get('http://localhost:8000/api/students');
            const students = response.data;

            const totalStudents = students.filter(s => !s.isArchived).length;
            const archivedCount = students.filter(s => s.isArchived).length;

            // Calculate total dues? Each student has totalDues field.
            const totalDues = students.reduce((acc, curr) => acc + (curr.totalDues || 0), 0);

            setStats({
                totalStudents,
                totalSessions: 0, // Need session count, simpler to ignore or fetch sessions
                totalDues,
                archivedCount
            });
        } catch (err) {
            console.error("Error fetching stats:", err);
        }
    };

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex items-center gap-4">
            <div className={`p-3 rounded-full ${color} text-white`}>
                <Icon size={24} />
            </div>
            <div>
                <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dashboard')}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title={t('total_students')}
                    value={stats.totalStudents}
                    icon={Users}
                    color="bg-blue-500"
                />
                <StatCard
                    title={t('total_dues')}
                    value={`$${stats.totalDues}`}
                    icon={DollarSign}
                    color="bg-green-500"
                />
                <StatCard
                    title={t('archive')}
                    value={stats.archivedCount}
                    icon={Archive}
                    color="bg-gray-500"
                />
                <StatCard
                    title="Active Sessions" // Translation key needed
                    value="-"
                    icon={BookOpen}
                    color="bg-primary"
                />
            </div>
        </div>
    );
};

export default Dashboard;
