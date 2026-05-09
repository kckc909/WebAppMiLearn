import React from 'react';
import { Trophy, Medal, Award, TrendingUp, TrendingDown, Minus, Loader2 } from 'lucide-react';
import { getStorageUrl } from '../../utils/storageUrl';
import { useLeaderboard } from '../../hooks/useGamification';

interface LeaderboardEntry {
  rank: number;
  userId: number;
  username: string;
  fullName: string;
  avatarUrl?: string;
  xp: number;
  level: number;
  previousRank?: number;
  coursesCompleted?: number;
  streakDays?: number;
}

interface LeaderboardTableProps {
  entries?: LeaderboardEntry[];
  currentUserId?: number;
  onUserClick?: (userId: number) => void;
  category?: string;
  timePeriod?: string;
  useRealData?: boolean; // If true, fetch from API; if false, use props
}

export const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  entries: propEntries,
  currentUserId,
  onUserClick,
  category = 'total_xp',
  timePeriod = 'all_time',
  useRealData = true
}) => {
  const { leaderboard, loading, error } = useLeaderboard({
    category,
    timePeriod,
    page: 1,
    limit: 50
  });

  // Use real data if available and useRealData is true, otherwise use props
  const entries = useRealData && leaderboard?.entries ? leaderboard.entries : (propEntries || []);

  if (useRealData && loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12">
        <div className="flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (useRealData && error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12">
        <div className="text-center">
          <Trophy className="w-12 h-12 text-red-300 mx-auto mb-3" />
          <p className="text-red-600">Không thể tải bảng xếp hạng</p>
          <p className="text-sm text-slate-500 mt-2">{error}</p>
        </div>
      </div>
    );
  }
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-amber-500 fill-current" />;
      case 2:
        return <Medal className="w-6 h-6 text-slate-400 fill-current" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-600 fill-current" />;
      default:
        return <span className="text-lg font-bold text-slate-600">#{rank}</span>;
    }
  };

  const getRankChange = (entry: LeaderboardEntry) => {
    if (!entry.previousRank) return null;
    
    const change = entry.previousRank - entry.rank;
    
    if (change > 0) {
      return (
        <div className="flex items-center gap-1 text-emerald-600 text-xs">
          <TrendingUp className="w-3 h-3" />
          <span>+{change}</span>
        </div>
      );
    } else if (change < 0) {
      return (
        <div className="flex items-center gap-1 text-red-600 text-xs">
          <TrendingDown className="w-3 h-3" />
          <span>{change}</span>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-1 text-slate-400 text-xs">
          <Minus className="w-3 h-3" />
        </div>
      );
    }
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-amber-400 to-amber-600';
    if (rank === 2) return 'bg-gradient-to-r from-slate-300 to-slate-500';
    if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600';
    return 'bg-slate-200';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Hạng
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Học viên
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Cấp độ
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                XP
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Thay đổi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {entries.map((entry) => {
              const isCurrentUser = entry.userId === currentUserId;
              
              return (
                <tr
                  key={entry.userId}
                  className={`
                    transition-colors
                    ${isCurrentUser ? 'bg-blue-50' : 'hover:bg-slate-50'}
                    ${onUserClick ? 'cursor-pointer' : ''}
                  `}
                  onClick={() => onUserClick?.(entry.userId)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 flex items-center justify-center">
                        {getRankIcon(entry.rank)}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={getStorageUrl(entry.avatarUrl) || '/user.jpg'}
                        alt={entry.fullName}
                        className="w-10 h-10 rounded-full border-2 border-slate-200"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/user.jpg';
                        }}
                      />
                      <div>
                        <p className={`font-semibold ${isCurrentUser ? 'text-primary' : 'text-slate-900'}`}>
                          {entry.fullName}
                          {isCurrentUser && (
                            <span className="ml-2 text-xs bg-primary text-white px-2 py-0.5 rounded-full">
                              Bạn
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-slate-500">@{entry.username}</p>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full text-sm font-bold">
                      <Award className="w-4 h-4" />
                      {entry.level}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 text-right">
                    <p className="text-lg font-bold text-slate-900">
                      {entry.xp.toLocaleString()}
                    </p>
                    <p className="text-xs text-slate-500">điểm kinh nghiệm</p>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {getRankChange(entry)}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {entries.length === 0 && (
        <div className="text-center py-12">
          <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600">Chưa có dữ liệu bảng xếp hạng</p>
        </div>
      )}
    </div>
  );
};

export default LeaderboardTable;
