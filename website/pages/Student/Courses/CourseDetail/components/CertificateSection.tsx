/**
 * Certificate Section Component
 * Hiển thị phần chứng nhận trong trang Course Detail
 */

import React from 'react';
import { Award, Loader2 } from 'lucide-react';
import { CertificatePreview } from '../../../../../components/certificate';

interface CertificateSectionProps {
	studentName?: string;
	courseTitle: string;
	isEnrolled: boolean;
	hasCertificate: boolean;
	enrollmentProgress?: number;
	isClaimingCertificate: boolean;
	onClaimCertificate: () => void;
}

const CertificateSection: React.FC<CertificateSectionProps> = ({
	studentName = '---',
	courseTitle,
	isEnrolled,
	hasCertificate,
	enrollmentProgress = 0,
	isClaimingCertificate,
	onClaimCertificate,
}) => {
	return (
		<div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
			<h2 className="text-2xl font-bold text-secondary mb-2">Chứng nhận hoàn thành khóa học</h2>
			<p className="text-slate-600 mb-6">
				Bạn sẽ nhận được giấy chứng nhận hoàn thành khóa học sau khi hoàn thành tối thiểu 80% nội dung khóa học.
			</p>
			
			{/* Certificate Card Preview */}
			<div className="relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 mb-6">
				<CertificatePreview
					studentName={'---'}
					courseTitle={courseTitle}
					instructorName="---"
					issuedDate="--/--/----"
					size="medium"
				/>
			</div>

			{/* Certificate Status */}
			{isEnrolled ? (
				<div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
					<div className="flex items-center gap-3">
						<div className={`w-10 h-10 rounded-full flex items-center justify-center ${
							hasCertificate 
								? 'bg-emerald-100' 
								: enrollmentProgress === 100 
									? 'bg-blue-100' 
									: 'bg-slate-200'
						}`}>
							<Award className={`w-5 h-5 ${
								hasCertificate 
									? 'text-emerald-600' 
									: enrollmentProgress === 100 
										? 'text-blue-600' 
										: 'text-slate-400'
							}`} />
						</div>
						<div>
							<p className="font-semibold text-secondary">
								{hasCertificate 
									? 'Bạn đã có chứng nhận' 
									: enrollmentProgress === 100 
										? 'Sẵn sàng nhận chứng nhận' 
										: 'Hoàn thành khóa học để nhận chứng nhận'}
							</p>
							<p className="text-sm text-slate-600">
								{hasCertificate 
									? 'Chứng nhận đã được cấp cho bạn' 
									: enrollmentProgress === 100 
										? 'Bạn đã hoàn thành 100% khóa học' 
										: `Tiến độ: ${enrollmentProgress}%`}
							</p>
						</div>
					</div>
					{enrollmentProgress === 100 && !hasCertificate && (
						<button
							onClick={onClaimCertificate}
							disabled={isClaimingCertificate}
							className="px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
						>
							{isClaimingCertificate ? (
								<>
									<Loader2 className="w-4 h-4 animate-spin" />
									Đang xử lý...
								</>
							) : (
								<>
									<Award className="w-4 h-4" />
									Nhận chứng nhận
								</>
							)}
						</button>
					)}
				</div>
			) : (
				<div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
					<p className="text-sm text-amber-800 text-center">
						<span className="font-semibold">Đăng ký khóa học</span> để có thể nhận chứng nhận khi hoàn thành
					</p>
				</div>
			)}
		</div>
	);
};

export default CertificateSection;
