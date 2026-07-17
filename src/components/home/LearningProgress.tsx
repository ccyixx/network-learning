import { useNavigate } from 'react-router-dom';
import { TrendingUp, Clock, Target, Calendar } from 'lucide-react';
import { Card } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';
import { Badge } from '../common/Badge';
import { useStore } from '@/store/useStore';
import { getLevelInfo, getProgressToNextLevel } from '@/utils/helpers';

export const LearningProgress = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, streakDays, lastCheckInDate, checkIn, answerRecords } = useStore();
  
  const levelInfo = user ? getLevelInfo(user.level) : null;
  const progress = user ? getProgressToNextLevel(user.level, user.experience) : 0;
  
  const totalAnswers = answerRecords.length;
  const correctAnswers = answerRecords.filter(r => r.is_correct).length;
  const correctRate = totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
  
  const today = new Date().toISOString().split('T')[0];
  const isCheckedIn = lastCheckInDate === today;
  
  if (!isLoggedIn) {
    return (
      <Card className="text-center">
        <div className="text-text-secondary mb-4">
          <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>登录后查看学习进度</p>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="px-6 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90 transition-all"
        >
          立即登录
        </button>
      </Card>
    );
  }
  
  return (
    <Card hover className="animate-slide-up" onClick={() => navigate('/profile')}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          学习进度
        </h3>
        <Badge variant="primary">{levelInfo?.name}</Badge>
      </div>
      
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
            <span className="text-2xl font-bold text-white">{user?.level}</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
            <span className="text-xs text-white">Lv</span>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">经验值</span>
            <span className="text-text-primary font-medium">
              {user?.experience} EXP
            </span>
          </div>
          <ProgressBar progress={progress} />
          <div className="text-right text-xs text-text-muted mt-1">
            {progress}% 到下一级
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-bg-dark rounded-xl">
          <div className="w-8 h-8 mx-auto mb-2 bg-primary/20 rounded-lg flex items-center justify-center">
            <Target className="w-4 h-4 text-primary" />
          </div>
          <div className="text-xl font-bold text-text-primary">{totalAnswers}</div>
          <div className="text-text-muted text-xs">答题数</div>
        </div>
        <div className="text-center p-3 bg-bg-dark rounded-xl">
          <div className="w-8 h-8 mx-auto mb-2 bg-success/20 rounded-lg flex items-center justify-center">
            <Clock className="w-4 h-4 text-success" />
          </div>
          <div className="text-xl font-bold text-success">{correctRate}%</div>
          <div className="text-text-muted text-xs">正确率</div>
        </div>
        <div className="text-center p-3 bg-bg-dark rounded-xl">
          <div className="w-8 h-8 mx-auto mb-2 bg-warning/20 rounded-lg flex items-center justify-center">
            <Calendar className="w-4 h-4 text-warning" />
          </div>
          <div className="text-xl font-bold text-warning">{streakDays}</div>
          <div className="text-text-muted text-xs">连续签到</div>
        </div>
      </div>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          checkIn();
        }}
        disabled={isCheckedIn}
        className={`w-full py-3 rounded-xl font-medium transition-all ${
          isCheckedIn
            ? 'bg-success/20 text-success cursor-not-allowed'
            : 'bg-gradient-primary text-white hover:opacity-90'
        }`}
      >
        {isCheckedIn ? '今日已签到' : '立即签到 +10 EXP'}
      </button>
    </Card>
  );
};
