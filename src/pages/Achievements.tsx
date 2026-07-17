import { Trophy, Star, BookOpen, Target, GraduationCap, CalendarCheck, Award, Share2, CheckCircle, Lock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { achievements } from '@/data/mockData';
import { useStore } from '@/store/useStore';

const iconMap: Record<string, typeof Trophy> = {
  Star,
  BookOpen,
  Target,
  GraduationCap,
  CalendarCheck,
  Award,
  Share2,
  CheckCircle,
};

export const Achievements = () => {
  const { achievementUsers } = useStore();
  
  const getUnlockedAchievements = () => {
    return achievementUsers.filter(a => a.unlocked);
  };
  
  const unlockedCount = getUnlockedAchievements().length;
  const totalCount = achievements.length;
  
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">成就系统</span>
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">成就徽章</h1>
          <p className="text-text-secondary">完成挑战，解锁成就，获得丰厚奖励</p>
        </div>
        
        <Card className="mb-8 text-center">
          <div className="flex items-center justify-center gap-8">
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">{unlockedCount}</div>
              <div className="text-text-muted">已解锁成就</div>
            </div>
            <div className="w-px h-16 bg-border" />
            <div>
              <div className="text-4xl font-bold text-text-primary mb-2">{totalCount}</div>
              <div className="text-text-muted">总成就数</div>
            </div>
            <div className="w-px h-16 bg-border" />
            <div>
              <div className="text-4xl font-bold text-success mb-2">{unlockedCount * 100}</div>
              <div className="text-text-muted">累计奖励 EXP</div>
            </div>
          </div>
        </Card>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || Trophy;
            const isUnlocked = achievementUsers.some(a => a.achievement_id === achievement.id && a.unlocked);
            
            return (
              <Card
                key={achievement.id}
                className={`relative overflow-hidden ${isUnlocked ? '' : 'opacity-60'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {isUnlocked && (
                  <div className="absolute top-0 right-0 w-20 h-20 bg-success/20 rounded-full -translate-y-1/2 translate-x-1/2" />
                )}
                
                <div className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all ${
                    isUnlocked 
                      ? 'bg-gradient-primary text-white glow' 
                      : 'bg-bg-hover text-text-muted'
                  }`}>
                    {isUnlocked ? (
                      <Icon className="w-8 h-8" />
                    ) : (
                      <Lock className="w-6 h-6" />
                    )}
                  </div>
                  
                  <h3 className={`font-semibold mb-2 ${isUnlocked ? 'text-text-primary' : 'text-text-muted'}`}>
                    {achievement.name}
                  </h3>
                  
                  <p className="text-text-muted text-sm mb-4 line-clamp-2">
                    {achievement.description}
                  </p>
                  
                  <Badge className={isUnlocked ? 'text-success' : 'text-text-muted'}>
                    +{achievement.reward} EXP
                  </Badge>
                </div>
              </Card>
            );
          })}
        </div>
        
        <Card className="mt-8">
          <h3 className="font-semibold text-text-primary mb-4">成就说明</h3>
          <div className="space-y-3 text-text-secondary text-sm">
            <p>• 完成特定任务即可解锁对应成就，获得经验值奖励</p>
            <p>• 累计解锁成就可获得额外奖励和荣誉标识</p>
            <p>• 成就奖励在解锁时自动发放</p>
            <p>• 连续签到7天和30天可获得特殊成就和高额奖励</p>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
