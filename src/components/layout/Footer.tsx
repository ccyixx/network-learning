import { BookOpen, Github, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">计算机学习</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-md">
              致力于为计算机学习者提供优质的在线学习资源和练习平台。通过系统化的题库和游戏化的学习方式，帮助您高效掌握计算机基础知识。
            </p>
          </div>
          
          <div>
            <h3 className="text-text-primary font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <a href="/questions" className="text-text-secondary hover:text-primary transition-colors text-sm">题库中心</a>
              </li>
              <li>
                <a href="/resources" className="text-text-secondary hover:text-primary transition-colors text-sm">学习资料</a>
              </li>
              <li>
                <a href="/ranking" className="text-text-secondary hover:text-primary transition-colors text-sm">排行榜</a>
              </li>
              <li>
                <a href="/achievements" className="text-text-secondary hover:text-primary transition-colors text-sm">成就系统</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-text-primary font-semibold mb-4">联系我们</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-text-secondary text-sm">
                <Mail className="w-4 h-4" />
                <span>contact@example.com</span>
              </li>
              <li className="flex items-center gap-2 text-text-secondary text-sm">
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © 2024 计算机学习. All rights reserved.
          </p>
          <p className="text-text-muted text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-error" /> for learners
          </p>
        </div>
      </div>
    </footer>
  );
};
