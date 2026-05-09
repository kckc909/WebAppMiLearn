import React, { useState, useEffect } from 'react';
import { Trophy, TrendingUp, Award, Users, Loader2 } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { LeaderboardTable } from '../../../components/gamification/LeaderboardTable';
import { LeaderboardFilters, TimeFilter, CategoryFilter } from '../../../components/gamification/LeaderboardFilters';
import { LeaderboardStats } from '../../../components/gamification/LeaderboardStats';
import { LeaderboardRank } from '../../../components/gamification/LeaderboardRank';
import { useLeaderboard } from '../../../hooks/useGamification';

/**
 * LEADERBOARD PAGE
 * 
 * Displays global leaderboard with filters and user's personal ranking.
 * 
 * TODO: Backend Integration Points:
 * 1. GET /api/gamification/leaderboard
 *    Query params: timeFilter, categoryFilter, page, limit
 *    Response: {
 *      entries: LeaderboardEntry[],
 *      currentUserRank: number,
 *      totalUsers: number,
 *      userStats: { xp, level, coursesCompleted, streakDays }
 *    }
 * 
 * 2. GET /api/gamification/leaderboard/user/:userId
 *    Response: User's detailed ranking and stats
 */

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

const LeaderboardPage: React.FC = () => {
  const { user } = useAuth();
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('weekly');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('overall');
  
  // Fetch real leaderboard data
  const { leaderboard, loading, error, refetch } = useLeaderboard(timeFilter);

  const handleFilterChange = () => {
    refetch();
  };

  useEffect(() => {
    handleFilterChange();
  }, [timeFilter, categoryFilter]);

  // Handle error state
  if (error) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <Trophy className="w-16 h-16 text-red-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-red-900 mb-2">Không thể tải bảng xếp hạng</h2>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  const topThree = leaderboard?.entries?.slice(0, 3) || [];
  const currentUserEntry = leaderboard?.entries?.find(e => e.userId === user?.id);
  const currentUserRank = currentUserEntry?.rank || leaderboard?.currentUserRank || 0;
  const userStats = leaderboard?.userStats || {
    xp: currentUserEntry?.xp || 0,
    level: currentUserEntry?.level || 1,
    coursesCompleted: currentUserEntry?.coursesCompleted || 0,
    streakDays: currentUserEntry?.streakDays || 0
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Bảng xếp hạng</h1>
        </div>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Cạnh tranh với các học viên khác và leo lên top đầu bảng xếp hạng!
        </p>
      </div>

      {/* Top 3 Podium */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6 text-center">
          🏆 Top 3 Xuất sắc nhất
        </h2>
        <div className="flex items-end justify-center gap-4 max-w-3xl mx-auto">
          {/* Rank 2 */}
          {topThree[1] && (
            <div className="flex-1 text-center">
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-slate-300 transform hover:scale-105 transition-transform">
                <LeaderboardRank rank={2} size="lg" />
                <img
                  src={topThree[1].avatarUrl || '/user.jpg'}
                  alt={topThree[1].fullName}
                  className="w-20 h-20 rounded-full mx-auto my-4 border-4 border-slate-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/user.jpg';
                  }}
                />
                <h3 className="font-bold text-slate-900">{topThree[1].fullName}</h3>
                <p className="text-sm text-slate-600 mb-2">@{topThree[1].username}</p>
                <div className="flex items-center justify-center gap-1 text-primary">
                  <Award className="w-4 h-4" />
                  <span className="font-bold">{topThree[1].level}</span>
                </div>
                <p className="text-2xl font-bold text-slate-900 mt-2">
                  {topThree[1].xp.toLocaleString()} XP
                </p>
              </div>
            </div>
          )}

          {/* Rank 1 */}
          {topThree[0] && (
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 shadow-2xl border-4 border-amber-400 transform hover:scale-105 transition-transform">
                <LeaderboardRank rank={1} size="lg" />
                <img
                  src={topThree[0].avatarUrl || '/user.jpg'}
                  alt={topThree[0].fullName}
                  className="w-24 h-24 rounded-full mx-auto my-4 border-4 border-amber-400"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/user.jpg';
                  }}
                />
                <h3 className="font-bold text-slate-900 text-lg">{topThree[0].fullName}</h3>
                <p className="text-sm text-slate-600 mb-2">@{topThree[0].username}</p>
                <div className="flex items-center justify-center gap-1 text-amber-600">
                  <Award className="w-5 h-5" />
                  <span className="font-bold text-lg">{topThree[0].level}</span>
                </div>
                <p className="text-3xl font-bold text-amber-600 mt-2">
                  {topThree[0].xp.toLocaleString()} XP
                </p>
              </div>
            </div>
          )}

          {/* Rank 3 */}
          {topThree[2] && (
            <div className="flex-1 text-center">
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-orange-300 transform hover:scale-105 transition-transform">
                <LeaderboardRank rank={3} size="lg" />
                <img
                  src={topThree[2].avatarUrl || '/user.jpg'}
                  alt={topThree[2].fullName}
                  className="w-20 h-20 rounded-full mx-auto my-4 border-4 border-orange-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/user.jpg';
                  }}
                />
                <h3 className="font-bold text-slate-900">{topThree[2].fullName}</h3>
                <p className="text-sm text-slate-600 mb-2">@{topThree[2].username}</p>
                <div className="flex items-center justify-center gap-1 text-primary">
                  <Award className="w-4 h-4" />
                  <span className="font-bold">{topThree[2].level}</span>
                </div>
                <p className="text-2xl font-bold text-slate-900 mt-2">
                  {topThree[2].xp.toLocaleString()} XP
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* User Stats */}
      {user && currentUserRank > 0 && (
        <LeaderboardStats
          currentRank={currentUserRank}
          totalUsers={leaderboard?.totalUsers || 0}
          xp={userStats.xp}
          level={userStats.level}
          coursesCompleted={userStats.coursesCompleted}
          streakDays={userStats.streakDays}
        />
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <LeaderboardFilters
          timeFilter={timeFilter}
          categoryFilter={categoryFilter}
          onTimeFilterChange={setTimeFilter}
          onCategoryFilterChange={setCategoryFilter}
        />
      </div>

      {/* Leaderboard Table */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : leaderboard?.entries && leaderboard.entries.length > 0 ? (
        <LeaderboardTable
          entries={leaderboard.entries}
          currentUserId={user?.id}
          onUserClick={(userId) => {
            // User profile view
          }}
        />
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <Trophy className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Chưa có dữ liệu</h3>
          <p className="text-slate-600">Bảng xếp hạng sẽ được cập nhật khi có người dùng tham gia.</p>
        </div>
      )}

      {/* Info Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Làm thế nào để leo hạng?</h3>
            <ul className="space-y-1 text-sm text-slate-700">
              <li>• Hoàn thành các khóa học và bài học để nhận XP</li>
              <li>• Duy trì chuỗi học tập hàng ngày để nhận bonus XP</li>
              <li>• Hoàn thành các mục tiêu hàng ngày</li>
              <li>• Mở khóa các thành tựu để nhận XP thưởng</li>
              <li>• Tham gia tích cực vào cộng đồng</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
