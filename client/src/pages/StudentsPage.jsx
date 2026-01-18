import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Plus, Search, Edit, Eye, Archive } from 'lucide-react';

const StudentsPage = () => {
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

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) && !student.isArchived
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('students')}</h1>
                <Link
                    to="/students/add"
                    className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors"
                >
                    <Plus size={20} />
                    <span>{t('add_student')}</span>
                </Link>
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
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                            <tr>
                                <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400">{t('name')}</th>
                                <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400">{t('level')}</th>
                                <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400">{t('course_type')}</th>
                                <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 text-right">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {filteredStudents.length > 0 ? (
                                filteredStudents.map((student) => (
                                    <tr key={student._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{student.name}</td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{student.level}</td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                            <span className={`px-2 py-1 rounded-full text-xs ${student.courseType === 'Full' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                                                {student.courseType}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link to={`/students/${student._id}`} className="p-2 text-gray-500 hover:text-primary transition-colors">
                                                    <Eye size={18} />
                                                </Link>
                                                {/* 
                        <Link to={`/students/${student._id}/edit`} className="p-2 text-gray-500 hover:text-blue-500 transition-colors">
                            <Edit size={18} />
                        </Link>
                         */}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                                        No students found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentsPage;
