
import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, CalendarDays, ChevronDown, ChevronDownIcon, LayoutDashboard, LogOut, Settings, User, Users, GraduationCap, Shield, ShoppingCart, Trophy, Award } from 'lucide-react';
import { student_routes, instructor_routes, admin_routes } from '../page_routes'
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { UserRole } from '../../types/enums';
import { getStorageUrl } from '../../utils/storageUrl';
import { LevelBadge } from '../../components/gamification/LevelBadge';
import { NotificationBell } from '../../components/notifications/NotificationBell';

const NavItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-slate-600'}`
    }
  >
    {children}
  </NavLink>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (avatarRef.current && !avatarRef.current.contains(event.target as Node)) {
        setIsAvatarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [avatarRef]);

  const handleLogout = () => {
    logout();
    setIsAvatarOpen(false);
    navigate(student_routes.home);
  }

  return (
    <header className="sticky top-0 z-50 bg-light/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <NavLink to={isAuthenticated ? '/' + student_routes.dashboard : student_routes.home} className="flex items-center space-x-2">
              <img src="/MiLearnLogo.png" alt="MiLearn Logo" className="h-10 w-10" />
              <span className="text-xl font-bold text-secondary">MiLearn</span>
            </NavLink>
            <nav className="hidden items-center space-x-6 md:flex">
              <NavItem to={isAuthenticated ? '/' + student_routes.dashboard : student_routes.home}>Trang chủ</NavItem>
              <NavItem to={'/' + student_routes.courses}>Khóa học</NavItem>
              {/* Chỉ hiển thị "Trở thành giảng viên" cho student hoặc chưa đăng nhập */}
              {(!isAuthenticated || user?.role === 'STUDENT') && (
                <NavItem to={'/' + student_routes.become_instructor}>Trở thành giảng viên</NavItem>
              )}
              <NavItem to={'/' + student_routes.about}>Giới thiệu</NavItem>
            </nav>
          </div>

          <div className="hidden items-center space-x-4 md:flex">
            {/* Notification Bell */}
            {isAuthenticated && (
              <NotificationBell useRealData={true} />
            )}

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2 text-slate-600 hover:text-primary hover:bg-slate-100 rounded-lg transition-colors"
              title="Giỏ hàng"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative" ref={avatarRef}>
                <button
                  onClick={() => setIsAvatarOpen(!isAvatarOpen)}
                  className="flex items-center space-x-2 focus:outline-none"
                >
                  <span className="text-sm font-medium text-slate-700 hidden lg:block">Hi, {user?.full_name || user?.username || 'User'}</span>
                  
                  <div className="relative">
                    <img 
                      src={getStorageUrl(user?.avatar_url) || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} 
                      alt="User Avatar" 
                      className="h-9 w-9 rounded-full border border-slate-200"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';
                      }}
                    />
                  </div>

                  <ChevronDownIcon className='w-5 h-5 text-slate-500' />
                </button>

                {isAvatarOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 border border-slate-100 animate-fade-in-down transform origin-top-right z-50">
                    <Link
                      to={'/' + student_routes.dashboard}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                    >
                      <LayoutDashboard className="mr-3 h-5 w-5" />
                      Học tập cá nhân
                    </Link>

                    <Link
                      to={'/' + student_routes.my_courses}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                    >
                      <BookOpen className="mr-3 h-5 w-5" />
                      Khóa học của tôi
                    </Link>

                    <Link
                      to={'/' + student_routes.leaderboard}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                    >
                      <Trophy className="mr-3 h-5 w-5" />
                      Bảng xếp hạng
                    </Link>

                    <Link
                      to={'/' + student_routes.achievements}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                    >
                      <Award className="mr-3 h-5 w-5" />
                      Thành tựu
                    </Link>

                    <Link
                      to="/cart"
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                    >
                      <ShoppingCart className="mr-3 h-5 w-5" />
                      Giỏ hàng
                    </Link>

                    <div className="border-t border-slate-100 my-1"></div>

                    <Link
                      to={'/' + student_routes.profile}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                    >
                      <User className="mr-3 h-5 w-5" />
                      Hồ sơ cá nhân
                    </Link>

                    <Link
                      to={'/' + student_routes.settings}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                    >
                      <Settings className="mr-3 h-5 w-5" />
                      Cài đặt
                    </Link>

                    <div className="border-t border-slate-100 my-1"></div>

                    {/* Role-based navigation */}
                    {user?.role == 'INSTRUCTOR' && (
                      <Link
                        to={'/instructor/' + instructor_routes.dashboard}
                        className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                      >
                        <GraduationCap className="mr-3 h-5 w-5" />
                        Trang Giảng viên
                      </Link>
                    )}

                    {user?.role == 'ADMIN' && (
                      <Link
                        to={'/admin/' + admin_routes.dashboard}
                        className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                      >
                        <Shield className="mr-3 h-5 w-5" />
                        Trang Quản trị
                      </Link>
                    )}

                    {(user?.role == 'SUPER_ADMIN') && (
                      <Link
                        to={'/superadmin/dashboard'}
                        className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                      >
                        <Shield className="mr-3 h-5 w-5" />
                        Trang Super Admin
                      </Link>
                    )}

                    {(user?.role == 'INSTRUCTOR' || user?.role == 'ADMIN' || user?.role == 'SUPER_ADMIN') && <div className="border-t border-slate-100 my-1"></div>}

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="mr-3 h-5 w-5" />
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <NavLink to={'/' + student_routes.auth} className="rounded-md px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Đăng nhập</NavLink>
                <NavLink to={'/' + student_routes.auth} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover">Đăng ký</NavLink>
              </>
            )}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 hover:text-primary">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200">
          <nav className="flex flex-col space-y-2 px-4 py-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-slate-100">
                  <img 
                    src={getStorageUrl(user?.avatar_url) || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} 
                    alt="Avatar" 
                    className="w-10 h-10 rounded-full"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';
                    }}
                  />
                  <div>
                    <p className="font-bold text-secondary">{user?.full_name || user?.username || 'User'}</p>
                    <p className="text-xs text-slate-500">
                      {user?.role == 'SUPER_ADMIN' ? 'Super Admin' : user?.role == 'ADMIN' ? 'Quản trị viên' : user?.role == 'INSTRUCTOR' ? 'Giảng viên' : 'Học viên'}
                    </p>
                  </div>
                </div>
                <div>
                  <div className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary">
                    <NavItem to={isAuthenticated ? '/' + student_routes.dashboard : '/' + student_routes.home}>Trang chủ</NavItem>
                  </div>
                  <div className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary">
                    <NavItem to={'/' + student_routes.courses}>Khóa học</NavItem>
                  </div>
                  {/* Chỉ hiển thị "Trở thành giảng viên" cho student */}
                  {user?.role === 'STUDENT' && (
                    <div className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary">
                      <NavItem to={'/' + student_routes.become_instructor}>Trở thành giảng viên</NavItem>
                    </div>
                  )}
                  <div className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary">
                    <NavItem to={'/' + student_routes.about}>Giới thiệu</NavItem>
                  </div>
                </div>
                <div className="border-t border-slate-100 my-1"></div>

                <Link
                  to={'/' + student_routes.dashboard}
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                >
                  <LayoutDashboard className="mr-3 h-5 w-5" />
                  Học tập cá nhân
                </Link>

                <Link
                  to={'/' + student_routes.my_courses}
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                >
                  <BookOpen className="mr-3 h-5 w-5" />
                  Khóa học của tôi
                </Link>

                <Link
                  to={'/' + student_routes.leaderboard}
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                >
                  <Trophy className="mr-3 h-5 w-5" />
                  Bảng xếp hạng
                </Link>

                <Link
                  to={'/' + student_routes.achievements}
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                >
                  <Award className="mr-3 h-5 w-5" />
                  Thành tựu
                </Link>

                <Link
                  to="/cart"
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                >
                  <ShoppingCart className="mr-3 h-5 w-5" />
                  Giỏ hàng
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                <Link
                  to={'/' + student_routes.profile}
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                >
                  <User className="mr-3 h-5 w-5" />
                  Hồ sơ cá nhân
                </Link>

                <Link
                  to={'/' + student_routes.settings}
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                >
                  <Settings className="mr-3 h-5 w-5" />
                  Cài đặt
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                {/* Role-based navigation for mobile */}
                {user?.role == 'INSTRUCTOR' && (
                  <Link
                    to={'/instructor/' + instructor_routes.dashboard}
                    className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                  >
                    <GraduationCap className="mr-3 h-5 w-5" />
                    Trang Giảng viên
                  </Link>
                )}

                {user?.role == 'ADMIN' && (
                  <Link
                    to={'/admin/' + admin_routes.dashboard}
                    className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                  >
                    <Shield className="mr-3 h-5 w-5" />
                    Trang Quản trị
                  </Link>
                )}

                {(user?.role == 'SUPER_ADMIN') && (
                  <Link
                    to={'/superadmin/dashboard'}
                    className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                  >
                    <Shield className="mr-3 h-5 w-5" />
                    Trang Super Admin
                  </Link>
                )}

                {(user?.role == 'INSTRUCTOR' || user?.role == 'ADMIN' || user?.role == 'SUPER_ADMIN') && <div className="border-t border-slate-100 my-1"></div>}

                <button onClick={handleLogout} className="text-left text-sm font-medium text-red-600 py-2">Đăng xuất</button>
              </>
            ) : (
              <>
                <NavItem to={'/' + student_routes.home}>Trang chủ</NavItem>
                <NavItem to={'/' + student_routes.courses}>Khóa học</NavItem>
                {/* Chỉ hiển thị "Trở thành giảng viên" cho người chưa đăng nhập */}
                <NavItem to={'/' + student_routes.become_instructor}>Trở thành giảng viên</NavItem>
                <NavItem to={'/' + student_routes.about}>Giới thiệu</NavItem>
                <div className="flex items-center space-x-2 pt-2 border-t border-slate-200">
                  <NavLink to={'/' + student_routes.auth} className="w-full text-center rounded-md bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">Đăng nhập</NavLink>
                  <NavLink to={'/' + student_routes.auth} className="w-full text-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover">Đăng ký</NavLink>
                </div>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;