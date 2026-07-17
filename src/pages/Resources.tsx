import { useState } from 'react';
import { BookOpen, Play, FileText, Clock, Eye, ChevronRight, Search, Filter } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { resources } from '@/data/mockData';
import { formatNumber } from '@/utils/helpers';

export const Resources = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  
  const categories = ['all', ...new Set(resources.map(r => r.category))];
  const types = ['all', 'video', 'document'];
  
  const filteredResources = resources.filter(resource => {
    if (searchQuery && !resource.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedCategory !== 'all' && resource.category !== selectedCategory) {
      return false;
    }
    if (selectedType !== 'all' && resource.type !== selectedType) {
      return false;
    }
    return true;
  });
  
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">学习资料</span>
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">精选学习资源</h1>
          <p className="text-text-secondary">丰富的视频教程和文档资料，助您系统学习计算机知识</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary" />
                筛选条件
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-text-secondary text-sm mb-2">分类</label>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                          selectedCategory === category
                            ? 'bg-primary/20 text-primary'
                            : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                        }`}
                      >
                        {category === 'all' ? '全部' : category}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-text-secondary text-sm mb-2">类型</label>
                  <div className="space-y-2">
                    {types.map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                          selectedType === type
                            ? 'bg-primary/20 text-primary'
                            : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                        }`}
                      >
                        {type === 'all' ? '全部' : type === 'video' ? '视频教程' : '文档资料'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
          
          <div className="lg:col-span-3">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索学习资料..."
                className="w-full pl-10 pr-4 py-3 bg-bg-card border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredResources.map((resource, index) => (
                <Card
                  key={resource.id}
                  hover
                  className="overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-40 mb-4">
                    <img
                      src={resource.thumbnail}
                      alt={resource.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      {resource.type === 'video' ? (
                        <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
                          <Play className="w-5 h-5 text-white ml-0.5" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-bg-card/90 flex items-center justify-center">
                          <FileText className="w-5 h-5 text-primary" />
                        </div>
                      )}
                      <Badge>{resource.type === 'video' ? '视频' : '文档'}</Badge>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
                    {resource.title}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {resource.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {formatNumber(resource.views)}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge className={resource.level === '入门' ? 'text-success' : 'text-warning'}>
                      {resource.level}
                    </Badge>
                    <button className="text-primary hover:text-primary-light transition-colors flex items-center gap-1">
                      学习
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
            
            {filteredResources.length === 0 && (
              <Card className="text-center py-12">
                <Search className="w-12 h-12 mx-auto mb-4 text-text-muted" />
                <div className="text-text-secondary">没有找到匹配的学习资料</div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};
