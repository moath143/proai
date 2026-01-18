import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { DollarSign, Search } from 'lucide-react';

const FinancialsPage = () => {
    const { t } = useTranslation();
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/students');
            setStudents(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    // Filter students with dues > 0 and not archived
    const filteredStudents = students.filter(student =>
        student.totalDues > 0 &&
        !student.isArchived &&
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalDues = filteredStudents.reduce((acc, curr) => acc + curr.totalDues, 0);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('financials')}</h1>

            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-medium text-green-800 dark:text-green-300">{t('total_dues')}</h2>
                    <p className="text-3xl font-bold text-green-700 dark:text-green-400">${totalDues}</p>
                </div>
                <div className="p-4 bg-green-100 dark:bg-green-800 rounded-full text-green-700 dark:text-white">
                    <DollarSign size={32} />
                </div>
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder={t('search_placeholder') || "Search students..."}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-dark-card dark:text-white focus:ring-2 focus:ring-primary outline-none"
                />
            </div>

            <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-800/50">
                        <tr>
                            <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400">{t('name')}</th>
                            <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400">{t('level')}</th>
                            <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400">Total Due</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map(student => (
                                <tr key={student._id}>
                                    <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{student.name}</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{student.level}</td>
                                    <td className="px-6 py-4 font-bold text-red-600 dark:text-red-400">${student.totalDues}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No pending dues.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FinancialsPage;
