import React, { useState } from 'react';
import { Facebook, Twitter, Linkedin, Link2, Check } from 'lucide-react';
import toast from 'react-hot-toast';

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
}

interface AchievementShareProps {
  achievement: Achievement;
  onClose?: () => void;
}

export const AchievementShare: React.FC<AchievementShareProps> = ({
  achievement,
  onClose
}) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = `${window.location.origin}/achievements/${achievement.id}`;
  const shareText = `Tôi vừa mở khóa thành tựu "${achievement.title}" trên MiLearn! 🎉`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Đã sao chép liên kết!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Không thể sao chép liên kết');
    }
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const handleShareTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const handleShareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <div className="text-6xl mb-3">{achievement.icon}</div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{achievement.title}</h3>
        <p className="text-slate-600 text-sm">{shareText}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={handleShareFacebook}
          className="flex flex-col items-center gap-2 p-4 border border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors group"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            <Facebook className="w-6 h-6 text-blue-600" />
          </div>
          <span className="text-xs font-medium text-slate-700">Facebook</span>
        </button>

        <button
          onClick={handleShareTwitter}
          className="flex flex-col items-center gap-2 p-4 border border-slate-200 rounded-lg hover:bg-sky-50 hover:border-sky-300 transition-colors group"
        >
          <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center group-hover:bg-sky-200 transition-colors">
            <Twitter className="w-6 h-6 text-sky-600" />
          </div>
          <span className="text-xs font-medium text-slate-700">Twitter</span>
        </button>

        <button
          onClick={handleShareLinkedIn}
          className="flex flex-col items-center gap-2 p-4 border border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors group"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            <Linkedin className="w-6 h-6 text-blue-700" />
          </div>
          <span className="text-xs font-medium text-slate-700">LinkedIn</span>
        </button>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <p className="text-sm font-medium text-slate-700 mb-2">Hoặc sao chép liên kết</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={shareUrl}
            readOnly
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-sm text-slate-600"
          />
          <button
            onClick={handleCopyLink}
            className={`
              px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2
              ${copied
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-primary hover:bg-primary-hover text-white'
              }
            `}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Đã sao chép
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" />
                Sao chép
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AchievementShare;
