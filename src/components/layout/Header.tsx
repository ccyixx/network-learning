import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X, User, Trophy, GraduationCap, BookMarked, Settings, LogOut } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { getLevelInfo, getProgressToNextLevel } from '@/utils/helpers';
import { ProgressBar } from '../common/ProgressBar';

export const Header = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const levelInfo = user ? getLevelInfo(user.level) : null;
  const progress = user ? getProgressToNextLevel(user.level, user.experience) : 0;
  
  const navItems = [
    { icon: BookOpen, label: '题库', path: '/questions' },
    { icon: GraduationCap, label: '学习资料', path: '/resources' },
    { icon: Trophy, label: '排行榜', path: '/ranking' },
    { icon: BookMarked, label: '成就', path: '/achievements' },
  ];
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-dark/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">计算机学习</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all duration-200"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="hidden sm:flex items-center gap-4">
                <div className="bg-bg-card rounded-xl px-4 py-2 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-bg-hover flex items-center justify-center">
                        <User className="w-5 h-5 text-text-secondary" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-white">
                        {user?.level}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{user?.username}</div>
                      <div className="text-xs text-text-muted">
                        {levelInfo?.name} · {user?.experience} EXP
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 w-32">
                    <ProgressBar progress={progress} size="sm" />
                  </div>
                </div>
                
                <div className="relative">
                  <button
                    className="w-10 h-10 rounded-lg bg-bg-card border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-primary/50 transition-all"
                    onClick={() => navigate('/profile')}
                  >
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-text-secondary hover:text-error hover:bg-error/10 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">退出</span>
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all"
                >
                  登录
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-4 py-2 rounded-lg bg-gradient-primary text-white hover:opacity-90 transition-all"
                >
                  注册
                </button>
              </div>
            )}
            
            <button
              className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all"
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
              {isLoggedIn && (
                <>
                  <button
                    onClick={() => {
                      navigate('/profile');
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all"
                  >
                    <User className="w-5 h-5" />
                    <span>个人中心</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-error hover:bg-error/10 transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>退出登录</span>
                  </button>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
