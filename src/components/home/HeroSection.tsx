import { useNavigate } from 'react-router-dom';
import { BookOpen, Play, Zap, Award, Users } from 'lucide-react';
import { Button } from '../common/Button';

export const HeroSection = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative overflow-hidden pt-20 pb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-dark to-bg-card" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-end/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">开始您的学习之旅</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-text-primary">掌握</span>
              <span className="text-gradient">计算机知识</span>
              <br />
              <span className="text-text-primary">轻松通过考试</span>
            </h1>
            
            <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto lg:mx-0">
              海量计算机题库，智能答题系统，游戏化学习体验。从入门到精通，助您成为计算机领域的佼佼者。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="primary" size="lg" onClick={() => navigate('/questions')}>
                <Play className="w-5 h-5 mr-2" />
                开始答题
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/resources')}>
                <BookOpen className="w-5 h-5 mr-2" />
                学习资料
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient">1000+</div>
                <div className="text-text-muted text-sm">题目数量</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient">5000+</div>
                <div className="text-text-muted text-sm">活跃用户</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient">95%</div>
                <div className="text-text-muted text-sm">好评率</div>
              </div>
            </div>
          </div>
          
          <div className="relative animate-slide-up">
            <div className="relative bg-bg-card rounded-2xl border border-border p-8 glow">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-primary rounded-xl flex items-center justify-center">
                <Award className="w-10 h-10 text-white" />
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-bg-dark rounded-xl">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-text-primary font-semibold">智能推荐</div>
                    <div className="text-text-muted text-sm">根据学习进度推荐题目</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-bg-dark rounded-xl">
                  <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <div className="text-text-primary font-semibold">社区互动</div>
                    <div className="text-text-muted text-sm">与其他学习者共同进步</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-bg-dark rounded-xl">
                  <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <div className="text-text-primary font-semibold">成就系统</div>
                    <div className="text-text-muted text-sm">解锁徽章，获得奖励</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
