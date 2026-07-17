import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Clock, Trophy, ChevronRight, CheckCircle } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { useStore } from '@/store/useStore';
import { questions } from '@/data/mockData';
import { getDifficultyLabel, getDifficultyColor } from '@/utils/helpers';

export const DailyChallenge = () => {
  const navigate = useNavigate();
  const { isLoggedIn, completedDailyChallenge, completeDailyChallenge, addAnswerRecord, user } = useStore();
  const [challengeQuestion, setChallengeQuestion] = useState(questions[0]);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  useEffect(() => {
    const today = new Date().toDateString();
    const seed = today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const index = seed % questions.length;
    setChallengeQuestion(questions[index]);
  }, []);
  
  const handleSelectAnswer = (label: string) => {
    if (completedDailyChallenge || showResult) return;
    setSelectedAnswer(label);
  };
  
  const handleSubmit = () => {
    if (!selectedAnswer || completedDailyChallenge) return;
    
    const correct = selectedAnswer === challengeQuestion.answer;
    setIsCorrect(correct);
    setShowResult(true);
    
    if (user) {
      addAnswerRecord({
        user_id: user.id,
        question_id: challengeQuestion.id,
        user_answer: selectedAnswer,
        is_correct: correct,
        time_spent: 0,
      });
    }
    
    if (correct) {
      completeDailyChallenge();
    }
  };
  
  return (
    <Card className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <Flame className="w-5 h-5 text-warning" />
          每日挑战
        </h3>
        <Badge variant="warning">+50 EXP</Badge>
      </div>
      
      {completedDailyChallenge ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
          <div className="text-xl font-bold text-text-primary mb-2">今日挑战已完成</div>
          <div className="text-text-secondary text-sm">明天再来吧！</div>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-4">
            <Badge className={getDifficultyColor(challengeQuestion.difficulty)}>
              {getDifficultyLabel(challengeQuestion.difficulty)}
            </Badge>
            <div className="flex items-center gap-1 text-text-muted text-sm">
              <Clock className="w-4 h-4" />
              限时3分钟
            </div>
          </div>
          
          <div className="text-text-primary mb-6 leading-relaxed">
            {challengeQuestion.content}
          </div>
          
          <div className="space-y-3 mb-6">
            {challengeQuestion.options?.map((option) => {
              let optionClass = 'p-4 bg-bg-dark rounded-xl border border-border cursor-pointer transition-all';
              
              if (showResult) {
                if (option.label === challengeQuestion.answer) {
                  optionClass += ' border-success bg-success/10 text-success';
                } else if (option.label === selectedAnswer && !isCorrect) {
                  optionClass += ' border-error bg-error/10 text-error';
                }
              } else if (selectedAnswer === option.label) {
                optionClass += ' border-primary bg-primary/10';
              }
              
              return (
                <div
                  key={option.id}
                  className={optionClass}
                  onClick={() => handleSelectAnswer(option.label)}
                >
                  <div className="flex items-start gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                      showResult && option.label === challengeQuestion.answer
                        ? 'bg-success text-white'
                        : showResult && option.label === selectedAnswer && !isCorrect
                        ? 'bg-error text-white'
                        : selectedAnswer === option.label
                        ? 'bg-primary text-white'
                        : 'bg-bg-hover text-text-secondary'
                    }`}>
                      {option.label}
                    </span>
                    <span className={`flex-1 ${
                      showResult && option.label === challengeQuestion.answer ? 'text-success' :
                      showResult && option.label === selectedAnswer && !isCorrect ? 'text-error' :
                      'text-text-primary'
                    }`}>
                      {option.content}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          
          {showResult && (
            <div className={`p-4 rounded-xl mb-4 ${isCorrect ? 'bg-success/10 border border-success/50' : 'bg-error/10 border border-error/50'}`}>
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <>
                    <Trophy className="w-5 h-5 text-success" />
                    <span className="font-semibold text-success">回答正确！</span>
                  </>
                ) : (
                  <>
                    <span className="text-error font-semibold">回答错误</span>
                    <span className="text-text-muted">正确答案是 {challengeQuestion.answer}</span>
                  </>
                )}
              </div>
              <div className="text-text-secondary text-sm">{challengeQuestion.analysis}</div>
            </div>
          )}
          
          {!showResult && (
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              disabled={!selectedAnswer}
              onClick={handleSubmit}
            >
              提交答案
            </Button>
          )}
          
          {showResult && !isLoggedIn && (
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => navigate('/login')}
            >
              登录领取奖励
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          )}
        </>
      )}
    </Card>
  );
};
