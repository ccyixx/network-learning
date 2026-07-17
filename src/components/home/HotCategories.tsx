import { useNavigate } from 'react-router-dom';
import { Database, Code, Cpu, Globe, Table, Languages, GitBranch, ChevronRight } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { categories } from '@/data/mockData';
import { questions } from '@/data/mockData';

const iconMap: Record<string, typeof Database> = {
  Database,
  Code,
  Cpu,
  Globe,
  Table,
  Languages,
  GitBranch,
};

export const HotCategories = () => {
  const navigate = useNavigate();
  
  const hotCategories = categories.map((cat) => {
    const count = questions.filter((q) => q.category_id === cat.id).length;
    return { ...cat, count };
  });
  
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-text-primary">热门题库</h2>
          <button
            onClick={() => navigate('/questions')}
            className="flex items-center gap-1 text-primary hover:text-primary-light transition-colors"
          >
            查看全部
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {hotCategories.slice(0, 8).map((category, index) => {
            const Icon = iconMap[category.icon] || Database;
            return (
              <Card
                key={category.id}
                hover
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => navigate(`/questions/category/${category.id}`)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-text-primary mb-1 truncate">
                      {category.name}
                    </h3>
                    <p className="text-text-muted text-sm mb-2 line-clamp-2">
                      {category.description}
                    </p>
                    <Badge variant="info">{category.count} 题</Badge>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
