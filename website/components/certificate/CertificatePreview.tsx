/**
 * Certificate Preview Component
 * Hiển thị preview của chứng nhận với các trường thông tin
 */

import React from 'react';
import { Award } from 'lucide-react';

interface CertificatePreviewProps {
	studentName?: string;
	courseTitle?: string;
	instructorName?: string;
	issuedDate?: string;
	size?: 'small' | 'medium' | 'large';
	className?: string;
}

const CertificatePreview: React.FC<CertificatePreviewProps> = ({
	studentName = '---',
	courseTitle = '---',
	instructorName = '---',
	issuedDate = '--/--/----',
	size = 'medium',
	className = '',
}) => {
	// Size configurations
	const sizeConfig = {
		small: {
			container: 'p-4',
			logo: 'w-8 h-8',
			logoText: 'text-base',
			title: 'text-base',
			subtitle: 'text-xs',
			label: 'text-xs',
			studentName: 'text-sm',
			courseTitle: 'text-sm',
			details: 'text-xs',
			signature: 'text-xs',
			signatureLine: 'w-16',
			award: 'w-6 h-6',
			corner: 'w-6 h-6',
			spacing: 'mb-2',
		},
		medium: {
			container: 'p-8',
			logo: 'w-12 h-12',
			logoText: 'text-xl',
			title: 'text-xl',
			subtitle: 'text-xs',
			label: 'text-sm',
			studentName: 'text-lg',
			courseTitle: 'text-base',
			details: 'text-xs',
			signature: 'text-xs',
			signatureLine: 'w-20',
			award: 'w-10 h-10',
			corner: 'w-8 h-8',
			spacing: 'mb-4',
		},
		large: {
			container: 'p-12',
			logo: 'w-20 h-20',
			logoText: 'text-3xl',
			title: 'text-3xl',
			subtitle: 'text-sm',
			label: 'text-base',
			studentName: 'text-2xl',
			courseTitle: 'text-xl',
			details: 'text-sm',
			signature: 'text-base',
			signatureLine: 'w-32',
			award: 'w-16 h-16',
			corner: 'w-16 h-16',
			spacing: 'mb-6',
		},
	};

	const config = sizeConfig[size];

	return (
		<div className={`relative bg-white rounded-lg shadow-md overflow-hidden border-2 border-emerald-200 ${className}`}>
			{/* Decorative corners */}
			<div className={`absolute top-2 left-2 ${config.corner} border-t-2 border-l-2 border-emerald-400 rounded-tl`}></div>
			<div className={`absolute top-2 right-2 ${config.corner} border-t-2 border-r-2 border-emerald-400 rounded-tr`}></div>
			<div className={`absolute bottom-2 left-2 ${config.corner} border-b-2 border-l-2 border-emerald-400 rounded-bl`}></div>
			<div className={`absolute bottom-2 right-2 ${config.corner} border-b-2 border-r-2 border-emerald-400 rounded-br`}></div>

			<div className={`${config.container} text-center`}>
				{/* Logo */}
				<div className={`flex justify-center ${config.spacing}`}>
					<div className={`${config.logo} rounded-full bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center`}>
						<span className={`${config.logoText} font-bold text-white`}>M</span>
					</div>
				</div>

				{/* Title */}
				<h3 className={`${config.title} font-serif font-bold text-secondary mb-1`}>
					CHỨNG NHẬN HOÀN THÀNH
				</h3>
				<p className={`${config.subtitle} text-slate-500 ${config.spacing}`}>CERTIFICATE OF COMPLETION</p>

				{/* Recipient */}
				<p className={`${config.label} text-slate-600 mb-1`}>Chứng nhận rằng</p>
				<h4 className={`${config.studentName} font-bold text-primary mb-3 border-b border-primary/30 pb-1 inline-block px-6`}>
					{studentName}
				</h4>

				{/* Course */}
				<p className={`${config.label} text-slate-600 mb-1`}>Đã hoàn thành xuất sắc khóa học</p>
				<h5 className={`${config.courseTitle} font-semibold text-secondary ${config.spacing}`}>
					{courseTitle}
				</h5>

				{/* Details */}
				<div className={`flex justify-center gap-8 ${config.details} text-slate-500 ${config.spacing}`}>
					<div>
						<p className="font-medium text-secondary">Giảng viên</p>
						<p>{instructorName}</p>
					</div>
					<div>
						<p className="font-medium text-secondary">Ngày cấp</p>
						<p>{issuedDate}</p>
					</div>
				</div>

				{/* Signature area */}
				<div className={`flex justify-between items-end px-8 mt-${size === 'small' ? '2' : size === 'medium' ? '4' : '8'}`}>
					<div className="text-center">
						<p className={`${config.signature} font-semibold text-slate-800 mb-1`} style={{ fontFamily: 'cursive' }}>
							{instructorName}
						</p>
						<div className={`${config.signatureLine} h-px bg-slate-300 mb-1`}></div>
						<p className={`${config.signature} text-slate-500`}>Giảng viên</p>
					</div>
					<div className="text-center">
						<Award className={`${config.award} text-emerald-500 mx-auto mb-1`} />
						<p className={`${config.signature} text-slate-400`}>MiLearn</p>
					</div>
					<div className="text-center">
						<p className={`${config.signature} font-semibold text-slate-800 mb-1`} style={{ fontFamily: 'cursive' }}>
							---
						</p>
						<div className={`${config.signatureLine} h-px bg-slate-300 mb-1`}></div>
						<p className={`${config.signature} text-slate-500`}>Ban giám đốc</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CertificatePreview;
