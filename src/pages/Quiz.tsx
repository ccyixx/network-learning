import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, XCircle, Bookmark, Trophy, ChevronLeft, ChevronRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { useStore } from '@/store/useStore';
import { questions, categories } from '@/data/mockData';
import { getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel } from '@/utils/helpers';

export const Quiz = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { addAnswerRecord, addCollection, user } = useStore();
  
  const [currentIndex, setCurrentIndex] = useState(parseInt(params.id || '0'));
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isCollected, setIsCollected] = useState(false);
  
  const currentQuestion = questions[currentIndex];
  const category = categories.find(c => c.id === currentQuestion?.category_id);
  
  useEffect(() => {
    if (!showResult) {
      const timer = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showResult]);
  
  useEffect(() => {
    setSelectedAnswer('');
    setShowResult(false);
    setTimeSpent(0);
    setIsCollected(false);
  }, [currentIndex]);
  
  const handleSelect = (label: string) => {
    if (showResult) return;
    setSelectedAnswer(label);
  };
  
  const handleSubmit = () => {
    if (!selectedAnswer || showResult || !currentQuestion) return;
    
    const correct = selectedAnswer === currentQuestion.answer;
    setIsCorrect(correct);
    setShowResult(true);
    
    if (user) {
      addAnswerRecord({
        user_id: user.id,
        question_id: currentQuestion.id,
        user_answer: selectedAnswer,
        is_correct: correct,
        time_spent: timeSpent,
      });
    }
  };
  
  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };
  
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  
  const handleAddCollection = () => {
    if (!user || !currentQuestion) {
      navigate('/login');
      return;
    }
    addCollection(currentQuestion.id);
    setIsCollected(true);
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  if (!currentQuestion) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="text-text-secondary">题目不存在</div>
          <Button variant="primary" className="mt-4" onClick={() => navigate('/questions')}>
            返回题库
          </Button>
        </div>
      </Layout>
    );
  }
  
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/questions')}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            返回题库
          </button>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-text-secondary">
              <Clock className="w-5 h-5" />
              <span className="font-mono">{formatTime(timeSpent)}</span>
            </div>
            <Badge variant="info">
              {currentIndex + 1} / {questions.length}
            </Badge>
          </div>
        </div>
        
        <Card className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Badge className={getDifficultyColor(currentQuestion.difficulty)}>
                {getDifficultyLabel(currentQuestion.difficulty)}
              </Badge>
              <Badge variant="info">{getQuestionTypeLabel(currentQuestion.type)}</Badge>
              {category && (
                <Badge variant="primary">{category.name}</Badge>
              )}
            </div>
            
            <button
              onClick={handleAddCollection}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                isCollected
                  ? 'bg-primary/20 text-primary'
                  : 'bg-bg-hover text-text-secondary hover:text-primary'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isCollected ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          <div className="text-xl text-text-primary mb-8 leading-relaxed">
            <span className="font-semibold text-primary mr-2">{currentIndex + 1}.</span>
            {currentQuestion.content}
          </div>
          
          <div className="space-y-4 mb-8">
            {currentQuestion.options?.map((option) => {
              const isSelected = selectedAnswer === option.label;
              const isCorrectAnswer = option.label === currentQuestion.answer;
              
              let optionClass = 'p-4 bg-bg-dark rounded-xl border border-border cursor-pointer transition-all';
              
              if (showResult) {
                if (isCorrectAnswer) {
                  optionClass += ' border-success bg-success/10 text-success';
                } else if (isSelected && !isCorrect) {
                  optionClass += ' border-error bg-error/10 text-error';
                }
              } else if (isSelected) {
                optionClass += ' border-primary bg-primary/10';
              }
              
              return (
                <div
                  key={option.id}
                  className={optionClass}
                  onClick={() => handleSelect(option.label)}
                >
                  <div className="flex items-start gap-4">
                    <span className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium ${
                      showResult && isCorrectAnswer
                        ? 'bg-success text-white'
                        : showResult && isSelected && !isCorrect
                        ? 'bg-error text-white'
                        : isSelected
                        ? 'bg-primary text-white'
                        : 'bg-bg-hover text-text-secondary'
                    }`}>
                      {option.label}
                    </span>
                    <span className={`flex-1 pt-1 ${
                      showResult && isCorrectAnswer ? 'text-success' :
                      showResult && isSelected && !isCorrect ? 'text-error' :
                      'text-text-primary'
                    }`}>
                      {option.content}
                    </span>
                    {showResult && isCorrectAnswer && (
                      <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
                    )}
                    {showResult && isSelected && !isCorrect && (
                      <XCircle className="w-6 h-6 text-error flex-shrink-0" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          {showResult && (
            <div className={`p-6 rounded-xl ${isCorrect ? 'bg-success/10 border border-success/50' : 'bg-error/10 border border-error/50'}`}>
              <div className="flex items-center gap-3 mb-3">
                {isCorrect ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <div className="font-semibold text-success">回答正确！</div>
                      <div className="text-text-muted text-sm">
                        {currentQuestion.difficulty === 'easy' && '+10 EXP'}
                        {currentQuestion.difficulty === 'medium' && '+20 EXP'}
                        {currentQuestion.difficulty === 'hard' && '+30 EXP'}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-full bg-error/20 flex items-center justify-center">
                      <XCircle className="w-5 h-5 text-error" />
                    </div>
                    <div>
                      <div className="font-semibold text-error">回答错误</div>
                      <div className="text-text-muted text-sm">
                        正确答案是 <span className="text-primary font-semibold">{currentQuestion.answer}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="text-text-secondary">
                <span className="font-medium text-text-primary">解析：</span>
                {currentQuestion.analysis}
              </div>
            </div>
          )}
        </Card>
        
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="lg"
            disabled={currentIndex === 0}
            onClick={handlePrev}
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            上一题
          </Button>
          
          <div className="flex gap-2">
            {questions.slice(Math.max(0, currentIndex - 3), Math.min(questions.length, currentIndex + 4)).map((_, index) => {
              const actualIndex = Math.max(0, currentIndex - 3) + index;
              return (
                <button
                  key={actualIndex}
                  onClick={() => setCurrentIndex(actualIndex)}
                  className={`w-10 h-10 rounded-lg font-medium transition-all ${
                    actualIndex === currentIndex
                      ? 'bg-primary text-white'
                      : 'bg-bg-card border border-border text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {actualIndex + 1}
                </button>
              );
            })}
          </div>
          
          {!showResult ? (
            <Button
              variant="primary"
              size="lg"
              disabled={!selectedAnswer}
              onClick={handleSubmit}
            >
              提交答案
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              disabled={currentIndex === questions.length - 1}
              onClick={handleNext}
            >
              下一题
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          )}
        </div>
        
        {showResult && currentIndex === questions.length - 1 && (
          <div className="mt-8 text-center">
            <Button variant="secondary" size="lg" onClick={() => navigate('/questions')}>
              返回题库
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};
