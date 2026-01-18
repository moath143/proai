import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Archive, Search } from 'lucide-react';

const ArchivePage = () => {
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

    const archivedStudents = students.filter(student =>
        student.isArchived &&
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('archive')}</h1>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder={t('search_placeholder') || "Search archived students..."}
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
                            <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400">Date Archived</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {archivedStudents.length > 0 ? (
                            archivedStudents.map(student => (
                                <tr key={student._id}>
                                    <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{student.name}</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{student.level}</td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {/* Backend doesn't store archive date explicitly, using updated_at or generic */}
                                        -
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No archived students.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ArchivePage;
