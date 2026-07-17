import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Search, Filter, Database, Code, Cpu, Globe, Table, Languages, GitBranch, ChevronRight, Bookmark, Play } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { useStore } from '@/store/useStore';
import { categories, questions } from '@/data/mockData';
import { getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel } from '@/utils/helpers';

const iconMap: Record<string, typeof Database> = {
  Database,
  Code,
  Cpu,
  Globe,
  Table,
  Languages,
  GitBranch,
};

export const QuestionBank = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { addCollection, collections, user } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  
  const selectedCategoryId = params.categoryId || '';
  const selectedCategory = categories.find(c => c.id === selectedCategoryId);
  
  let filteredQuestions = questions;
  
  if (selectedCategoryId) {
    filteredQuestions = filteredQuestions.filter(q => q.category_id === selectedCategoryId);
  }
  
  if (searchQuery) {
    filteredQuestions = filteredQuestions.filter(q => 
      q.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  if (selectedDifficulty !== 'all') {
    filteredQuestions = filteredQuestions.filter(q => q.difficulty === selectedDifficulty);
  }
  
  if (selectedType !== 'all') {
    filteredQuestions = filteredQuestions.filter(q => q.type === selectedType);
  }
  
  const handleAddCollection = (e: React.MouseEvent, questionId: string) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    addCollection(questionId);
  };
  
  const isCollected = (questionId: string) => {
    return collections.some(c => c.question_id === questionId);
  };
  
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            {selectedCategory ? selectedCategory.name : '题库中心'}
          </h1>
          <p className="text-text-secondary">
            {selectedCategory?.description || '选择题目开始练习，提升您的计算机知识'}
          </p>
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
                  <label className="block text-text-secondary text-sm mb-2">知识点分类</label>
                  <div className="space-y-2">
                    <button
                      onClick={() => navigate('/questions')}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        !selectedCategoryId
                          ? 'bg-primary/20 text-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                      }`}
                    >
                      全部
                    </button>
                    {categories.map((category) => {
                      const Icon = iconMap[category.icon] || Database;
                      return (
                        <button
                          key={category.id}
                          onClick={() => navigate(`/questions/category/${category.id}`)}
                          className={`w-full text-left px-4 py-2 rounded-lg transition-all flex items-center gap-3 ${
                            selectedCategoryId === category.id
                              ? 'bg-primary/20 text-primary'
                              : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {category.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
                
                <div>
                  <label className="block text-text-secondary text-sm mb-2">难度</label>
                  <div className="space-y-2">
                    {[
                      { value: 'all', label: '全部' },
                      { value: 'easy', label: '简单' },
                      { value: 'medium', label: '中等' },
                      { value: 'hard', label: '困难' },
                    ].map((item) => (
                      <button
                        key={item.value}
                        onClick={() => setSelectedDifficulty(item.value)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                          selectedDifficulty === item.value
                            ? 'bg-primary/20 text-primary'
                            : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-text-secondary text-sm mb-2">题型</label>
                  <div className="space-y-2">
                    {[
                      { value: 'all', label: '全部' },
                      { value: 'single', label: '单选题' },
                      { value: 'multiple', label: '多选题' },
                      { value: 'judge', label: '判断题' },
                    ].map((item) => (
                      <button
                        key={item.value}
                        onClick={() => setSelectedType(item.value)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                          selectedType === item.value
                            ? 'bg-primary/20 text-primary'
                            : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
          
          <div className="lg:col-span-3">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索题目..."
                  className="w-full pl-10 pr-4 py-3 bg-bg-card border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <Button variant="primary" onClick={() => navigate('/quiz/0')}>
                <Play className="w-5 h-5 mr-2" />
                开始答题
              </Button>
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <span className="text-text-secondary text-sm">共 {filteredQuestions.length} 道题目</span>
            </div>
            
            <div className="space-y-4">
              {filteredQuestions.map((question, index) => {
                const category = categories.find(c => c.id === question.category_id);
                const collected = isCollected(question.id);
                
                return (
                  <Card
                    key={question.id}
                    hover
                    className="flex items-center justify-between"
                    onClick={() => navigate(`/quiz/${index}`)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className={getDifficultyColor(question.difficulty)}>
                          {getDifficultyLabel(question.difficulty)}
                        </Badge>
                        <Badge variant="info">{getQuestionTypeLabel(question.type)}</Badge>
                        {category && (
                          <Badge variant="primary">{category.name}</Badge>
                        )}
                      </div>
                      <p className="text-text-primary line-clamp-2">
                        {question.content}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <button
                        onClick={(e) => handleAddCollection(e, question.id)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                          collected
                            ? 'bg-primary/20 text-primary'
                            : 'bg-bg-hover text-text-secondary hover:text-primary'
                        }`}
                      >
                        <Bookmark className={`w-5 h-5 ${collected ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        onClick={() => navigate(`/quiz/${index}`)}
                        className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </Card>
                );
              })}
            </div>
            
            {filteredQuestions.length === 0 && (
              <Card className="text-center py-12">
                <Search className="w-12 h-12 mx-auto mb-4 text-text-muted" />
                <div className="text-text-secondary">没有找到匹配的题目</div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};
