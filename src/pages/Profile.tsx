import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, TrendingUp, Target, Clock, Calendar, Bookmark, XCircle, Award, Settings, LogOut, ChevronRight, Trophy } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { ProgressBar } from '@/components/common/ProgressBar';
import { Button } from '@/components/common/Button';
import { useStore } from '@/store/useStore';
import { getLevelInfo, getProgressToNextLevel, getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel } from '@/utils/helpers';
import { questions, categories } from '@/data/mockData';
export const Profile = () => {
 const navigate = useNavigate();
 const { user, isLoggedIn, logout, answerRecords, collections, removeCollection } = useStore();
 const [activeTab, setActiveTab] = useState<'stats' | 'wrong' | 'favorites'>('stats');
 if (!isLoggedIn) {
 navigate('/login');
 return null;
 }
 const levelInfo = user ? getLevelInfo(user.level) : null;
 const progress = user ? getProgressToNextLevel(user.level, user.experience) : 0;
 const totalAnswers = answerRecords.length;
 const correctAnswers = answerRecords.filter(r => r.is_correct).length;
 const correctRate = totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
 const wrongRecords = answerRecords.filter(r => !r.is_correct);
 const wrongQuestions = wrongRecords.map(record => {
 const question = questions.find(q => q.id === record.question_id);
 const category = question ? categories.find(c => c.id === question.category_id) : null;
 return { ...record, question, category };
 }).filter(item => item.question);
 const favoriteQuestions = collections.map(coll => {
 const question = questions.find(q => q.id === coll.question_id);
 const category = question ? categories.find(c => c.id === question.category_id) : null;
 return { ...coll, question, category };
 }).filter(item => item.question);
 const handleRemoveFavorite = (questionId: string) => {
 removeCollection(questionId);
 };
 const tabs = [
 { id: 'stats', label: '学习统计', icon: TrendingUp },
 { id: 'wrong', label: '错题本', icon: XCircle },
 { id: 'favorites', label: '收藏夹', icon: Bookmark },
 ] as const;
 return (<Layout>
 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
 <Card className="mb-6">
 <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
 <div className="relative">
 <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center">
 <User className="w-12 h-12 text-white"/>
 </div>
 <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary-dark rounded-full flex items-center justify-center text-lg font-bold text-white border-4 border-bg-card">
 {user?.level}
 </div>
 </div>
 
 <div className="flex-1">
 <div className="flex items-center gap-3 mb-2">
 <h1 className="text-2xl font-bold text-text-primary">{user?.username}</h1>
 <Badge variant="primary">{levelInfo?.name}</Badge>
 </div>
 <p className="text-text-secondary mb-4">{user?.email}</p>
 
 <div className="flex items-center gap-6">
 <div>
 <div className="text-3xl font-bold text-gradient">{user?.experience}</div>
 <div className="text-text-muted text-sm">经验值</div>
 </div>
 <div className="w-px h-12 bg-border"/>
 <div>
 <div className="text-3xl font-bold text-success">{correctRate}%</div>
 <div className="text-text-muted text-sm">正确率</div>
 </div>
 <div className="w-px h-12 bg-border"/>
 <div>
 <div className="text-3xl font-bold text-warning">{totalAnswers}</div>
 <div className="text-text-muted text-sm">答题数</div>
 </div>
 </div>
 
 <div className="mt-4 w-full max-w-xs">
 <div className="flex items-center justify-between mb-2">
 <span className="text-text-secondary text-sm">升级进度</span>
 <span className="text-text-muted text-sm">{progress}%</span>
 </div>
 <ProgressBar progress={progress} size="lg"/>
 </div>
 </div>
 
 <div className="flex flex-col gap-2">
 <Button variant="outline" onClick={() => navigate('/achievements')}>
 <Award className="w-5 h-5 mr-2"/>
 查看成就
 </Button>
 <Button variant="ghost" onClick={() => logout()}>
 <LogOut className="w-5 h-5 mr-2"/>
 退出登录
 </Button>
 </div>
 </div>
 </Card>
 
 <div className="flex gap-2 mb-6">
 {tabs.map((tab) => (<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${activeTab === tab.id
 ? 'bg-primary text-white'
 : 'bg-bg-card border border-border text-text-secondary hover:text-text-primary'}`}>
 <tab.icon className="w-5 h-5"/>
 {tab.label}
 </button>))}
 </div>
 
 {activeTab === 'stats' && (<Card>
 <h3 className="font-semibold text-text-primary mb-6 flex items-center gap-2">
 <TrendingUp className="w-5 h-5 text-primary"/>
 学习统计
 </h3>
 
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
 <div className="bg-bg-dark rounded-xl p-4 text-center">
 <div className="w-10 h-10 mx-auto mb-3 bg-primary/20 rounded-lg flex items-center justify-center">
 <Target className="w-5 h-5 text-primary"/>
 </div>
 <div className="text-2xl font-bold text-text-primary">{totalAnswers}</div>
 <div className="text-text-muted text-sm">累计答题</div>
 </div>
 
 <div className="bg-bg-dark rounded-xl p-4 text-center">
 <div className="w-10 h-10 mx-auto mb-3 bg-success/20 rounded-lg flex items-center justify-center">
 <TrendingUp className="w-5 h-5 text-success"/>
 </div>
 <div className="text-2xl font-bold text-success">{correctAnswers}</div>
 <div className="text-text-muted text-sm">正确答案</div>
 </div>
 
 <div className="bg-bg-dark rounded-xl p-4 text-center">
 <div className="w-10 h-10 mx-auto mb-3 bg-warning/20 rounded-lg flex items-center justify-center">
 <Clock className="w-5 h-5 text-warning"/>
 </div>
 <div className="text-2xl font-bold text-warning">{Math.round(totalAnswers * 0.5)}</div>
 <div className="text-text-muted text-sm">学习时长(分)</div>
 </div>
 
 <div className="bg-bg-dark rounded-xl p-4 text-center">
 <div className="w-10 h-10 mx-auto mb-3 bg-primary/20 rounded-lg flex items-center justify-center">
 <Calendar className="w-5 h-5 text-primary"/>
 </div>
 <div className="text-2xl font-bold text-text-primary">7</div>
 <div className="text-text-muted text-sm">连续学习(天)</div>
 </div>
 </div>
 
 <div className="space-y-4">
 <h4 className="text-text-primary font-medium">成就预览</h4>
 <div className="flex gap-4">
 {[
 { icon: Trophy, name: '初试锋芒', unlocked: true },
 { icon: Award, name: '勤奋学习', unlocked: false },
 { icon: Target, name: '百发百中', unlocked: false },
 { icon: Calendar, name: '坚持不懈', unlocked: true },
 ].map((achievement, index) => (<div key={index} className={`flex flex-col items-center p-4 rounded-xl ${achievement.unlocked ? 'bg-bg-dark' : 'bg-bg-hover opacity-50'}`}>
 <div className={`w-12 h-12 rounded-full flex items-center justify-center ${achievement.unlocked ? 'bg-primary/20 text-primary' : 'bg-bg-card text-text-muted'}`}>
 <achievement.icon className="w-6 h-6"/>
 </div>
 <div className="text-text-primary text-sm mt-2">{achievement.name}</div>
 </div>))}
 </div>
 <Button variant="outline" className="w-full" onClick={() => navigate('/achievements')}>
 查看全部成就
 <ChevronRight className="w-5 h-5 ml-2"/>
 </Button>
 </div>
 </Card>)}
 
 {activeTab === 'wrong' && (<Card>
 <h3 className="font-semibold text-text-primary mb-6 flex items-center gap-2">
 <XCircle className="w-5 h-5 text-error"/>
 错题本
 <Badge variant="error">{wrongQuestions.length}</Badge>
 </h3>
 
 {wrongQuestions.length === 0 ? (<div className="text-center py-12">
 <XCircle className="w-12 h-12 mx-auto mb-4 text-text-muted"/>
 <div className="text-text-secondary">暂无错题</div>
 </div>) : (<div className="space-y-4">
 {wrongQuestions.map((item) => (<div key={item.id} className="bg-bg-dark rounded-xl p-4">
 <div className="flex items-start justify-between">
 <div className="flex-1">
 <div className="flex items-center gap-2 mb-2">
 <Badge className={getDifficultyColor(item.question.difficulty)}>
 {getDifficultyLabel(item.question.difficulty)}
 </Badge>
 <Badge variant="info">{getQuestionTypeLabel(item.question.type)}</Badge>
 {item.category && (<Badge variant="primary">{item.category.name}</Badge>)}
 </div>
 <p className="text-text-primary mb-2 line-clamp-2">
 {item.question.content}
 </p>
 <div className="flex items-center gap-4 text-sm">
 <span className="text-error">你的答案: {item.user_answer}</span>
 <span className="text-success">正确答案: {item.question.answer}</span>
 </div>
 </div>
 <button onClick={() => navigate(`/quiz/${questions.indexOf(item.question)}`)} className="px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary hover:text-white transition-all">
 重新练习
 </button>
 </div>
 </div>))}
 </div>)}
 </Card>)}
 
 {activeTab === 'favorites' && (<Card>
 <h3 className="font-semibold text-text-primary mb-6 flex items-center gap-2">
 <Bookmark className="w-5 h-5 text-primary"/>
 收藏夹
 <Badge variant="primary">{favoriteQuestions.length}</Badge>
 </h3>
 
 {favoriteQuestions.length === 0 ? (<div className="text-center py-12">
 <Bookmark className="w-12 h-12 mx-auto mb-4 text-text-muted"/>
 <div className="text-text-secondary">暂无收藏</div>
 </div>) : (<div className="space-y-4">
 {favoriteQuestions.map((item) => (<div key={item.id} className="bg-bg-dark rounded-xl p-4">
 <div className="flex items-start justify-between">
 <div className="flex-1">
 <div className="flex items-center gap-2 mb-2">
 <Badge className={getDifficultyColor(item.question.difficulty)}>
 {getDifficultyLabel(item.question.difficulty)}
 </Badge>
 <Badge variant="info">{getQuestionTypeLabel(item.question.type)}</Badge>
 {item.category && (<Badge variant="primary">{item.category.name}</Badge>)}
 </div>
 <p className="text-text-primary line-clamp-2">
 {item.question.content}
 </p>
 </div>
 <div className="flex items-center gap-2">
 <button onClick={() => navigate(`/quiz/${questions.indexOf(item.question)}`)} className="px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary hover:text-white transition-all">
 练习
 </button>
 <button onClick={() => handleRemoveFavorite(item.question_id)} className="w-10 h-10 rounded-lg bg-error/20 text-error flex items-center justify-center hover:bg-error hover:text-white transition-all">
 <XCircle className="w-5 h-5"/>
 </button>
 </div>
 </div>
 </div>))}
 </div>)}
 </Card>)}
 </div>
 </Layout>);
};
