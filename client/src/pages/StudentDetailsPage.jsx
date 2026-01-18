import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { ArrowLeft, Clock, DollarSign, Calendar, Plus, Save } from 'lucide-react';

const StudentDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [student, setStudent] = useState(null);
    const [showAddSession, setShowAddSession] = useState(false);
    const [newSession, setNewSession] = useState({
        date: new Date().toISOString().split('T')[0],
        time: '',
        amount: '',
        notes: ''
    });

    useEffect(() => {
        fetchStudent();
    }, [id]);

    const fetchStudent = async () => {
        try {
            const response = await axios.get(`http://localhost:8000/api/students/${id}`);
            setStudent(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleArchive = async () => {
        // Logic for archiving
        if (window.confirm("Are you sure you want to archive this student?")) {
            try {
                await axios.put(`http://localhost:8000/api/students/${id}/archive`);
                navigate('/students');
            } catch (err) {
                console.error(err);
            }
        }
    }

    const handleAddSession = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:8000/api/sessions/${id}`, newSession);
            setShowAddSession(false);
            setNewSession({
                date: new Date().toISOString().split('T')[0],
                time: '',
                amount: '',
                notes: ''
            });
            fetchStudent(); // Refresh data
        } catch (err) {
            console.error(err);
        }
    };

    if (!student) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/students')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                        <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{student.name}</h1>
                        <p className="text-gray-500 dark:text-gray-400">{student.level} • {student.courseType}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    {!student.isArchived && (
                        <button
                            onClick={handleArchive}
                            className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                            Archive Student
                        </button>
                    )}
                    <button
                        onClick={() => setShowAddSession(!showAddSession)}
                        className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors"
                    >
                        <Plus size={20} />
                        <span>Add Session</span>
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Dues</h3>
                    <p className="text-3xl font-bold text-primary">${student.totalDues}</p>
                </div>
                <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Sessions</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{student.sessions?.length || 0}</p>
                </div>
                <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Registration Date</h3>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">{new Date(student.registrationDate).toLocaleDateString()}</p>
                </div>
            </div>

            {/* Add Session Form */}
            {showAddSession && (
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">New Session</h3>
                    <form onSubmit={handleAddSession} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                            <input
                                type="date"
                                required
                                value={newSession.date}
                                onChange={(e) => setNewSession({ ...newSession, date: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-dark-card dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Time</label>
                            <input
                                type="time"
                                required
                                value={newSession.time}
                                onChange={(e) => setNewSession({ ...newSession, time: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-dark-card dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                            <input
                                type="number"
                                required
                                min="0"
                                value={newSession.amount}
                                onChange={(e) => setNewSession({ ...newSession, amount: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-dark-card dark:text-white"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                        >
                            <Save size={18} />
                            Save
                        </button>
                    </form>
                </div>
            )}

            {/* Sessions List */}
            <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">{t('sessions')}</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-800/50">
                            <tr>
                                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Date</th>
                                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Time</th>
                                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Amount</th>
                                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {student.sessions && student.sessions.length > 0 ? (
                                student.sessions.map((session) => (
                                    <tr key={session._id}>
                                        <td className="px-6 py-4 text-gray-900 dark:text-white">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={16} className="text-gray-400" />
                                                {new Date(session.date).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                            <div className="flex items-center gap-2">
                                                <Clock size={16} className="text-gray-400" />
                                                {session.time}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-green-600 dark:text-green-400">
                                            <div className="flex items-center gap-1">
                                                <DollarSign size={14} />
                                                {session.amount}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{session.notes || '-'}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No sessions recorded.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentDetailsPage;
