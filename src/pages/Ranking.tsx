import { useState } from 'react';
import { Trophy, TrendingUp, Target, Medal, User, Award } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { leaderboard } from '@/data/mockData';

type RankType = 'experience' | 'questions' | 'accuracy';

export const Ranking = () => {
  const [activeTab, setActiveTab] = useState<RankType>('experience');
  
  const tabs = [
    { id: 'experience' as RankType, label: '经验排行', icon: Trophy },
    { id: 'questions' as RankType, label: '答题排行', icon: Target },
    { id: 'accuracy' as RankType, label: '正确率排行', icon: TrendingUp },
  ];
  
  const sortedLeaderboard = [...leaderboard].sort((a, b) => {
    switch (activeTab) {
      case 'experience':
        return b.experience - a.experience;
      case 'questions':
        return b.total_answers - a.total_answers;
      case 'accuracy':
        return b.correct_rate - a.correct_rate;
      default:
        return 0;
    }
  });
  
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Award className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Award className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-text-muted font-medium">{rank}</span>;
    }
  };
  
  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500/20 to-yellow-500/5 border-yellow-500/50';
      case 2:
        return 'bg-gradient-to-r from-gray-400/20 to-gray-400/5 border-gray-400/50';
      case 3:
        return 'bg-gradient-to-r from-amber-600/20 to-amber-600/5 border-amber-600/50';
      default:
        return 'bg-bg-card border-border';
    }
  };
  
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">排行榜</span>
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">学习排行榜</h1>
          <p className="text-text-secondary">查看其他学习者的成绩，激励自己不断进步</p>
        </div>
        
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-bg-card border border-border text-text-secondary hover:text-text-primary'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="space-y-4">
          {sortedLeaderboard.map((user, index) => {
            const rank = index + 1;
            return (
              <Card
                key={user.id}
                className={`${getRankBg(rank)} ${rank <= 3 ? 'glow' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center">
                    {getRankIcon(rank)}
                  </div>
                  
                  <div className="w-12 h-12 rounded-full bg-bg-hover flex items-center justify-center">
                    <User className="w-6 h-6 text-text-secondary" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-text-primary">{user.username}</span>
                      <Badge variant="primary">Lv.{user.level}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-text-muted">
                      <span>答题数: {user.total_answers}</span>
                      <span>正确率: {user.correct_rate}%</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-xl font-bold ${rank === 1 ? 'text-yellow-500' : rank === 2 ? 'text-gray-400' : rank === 3 ? 'text-amber-600' : 'text-gradient'}`}>
                      {activeTab === 'experience' && `${user.experience} EXP`}
                      {activeTab === 'questions' && `${user.total_answers} 题`}
                      {activeTab === 'accuracy' && `${user.correct_rate}%`}
                    </div>
                    <div className="text-text-muted text-sm">
                      {activeTab === 'experience' && '经验值'}
                      {activeTab === 'questions' && '答题数量'}
                      {activeTab === 'accuracy' && '正确率'}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        
        <Card className="mt-8 text-center">
          <div className="py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <div className="text-text-primary font-semibold mb-2">登录后查看您的排名</div>
            <p className="text-text-secondary text-sm">完成更多题目，提升您的排名！</p>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
