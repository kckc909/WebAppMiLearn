import React from 'react';
import { Users } from 'lucide-react';
import { useCourseDataManager } from '../../../../../hooks/useCourseDataManager';

const InstructorCourseStudents: React.FC = () => {
    const { courseData } = useCourseDataManager(1); // Get course ID from params/router
    
    // Load students from course state instead of mock data
    const students = courseData?.enrollments?.map(enrollment => ({
        id: enrollment.student.id,
        name: enrollment.student.full_name,
        email: enrollment.student.email,
        progress: enrollment.progress || 0,
        enrolledDate: new Date(enrollment.created_at).toLocaleDateString('vi-VN')
    })) || [];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-secondary">Học viên</h1>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Học viên</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Tiến độ</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Ngày đăng ký</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {students.map((student) => (
                            <tr key={student.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 text-sm font-medium">{student.name}</td>
                                <td className="px-6 py-4 text-sm">{student.email}</td>
                                <td className="px-6 py-4 text-sm">{student.progress}%</td>
                                <td className="px-6 py-4 text-sm">{student.enrolledDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InstructorCourseStudents;
