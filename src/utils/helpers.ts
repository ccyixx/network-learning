import { levels } from '@/data/mockData';

export const getLevelInfo = (level: number) => {
  return levels.find(l => l.level === level) || levels[0];
};

export const getNextLevelInfo = (level: number) => {
  return levels.find(l => l.level === level + 1);
};

export const getProgressToNextLevel = (currentLevel: number, currentExperience: number) => {
  const currentLevelInfo = getLevelInfo(currentLevel);
  const nextLevelInfo = getNextLevelInfo(currentLevel);
  
  if (!nextLevelInfo) return 100;
  
  const total = nextLevelInfo.min_experience - currentLevelInfo.min_experience;
  const current = currentExperience - currentLevelInfo.min_experience;
  
  return Math.min(100, Math.round((current / total) * 100));
};

export const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};

export const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return 'text-success';
    case 'medium':
      return 'text-warning';
    case 'hard':
      return 'text-error';
    default:
      return 'text-text-secondary';
  }
};

export const getDifficultyLabel = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return '简单';
    case 'medium':
      return '中等';
    case 'hard':
      return '困难';
    default:
      return difficulty;
  }
};

export const getQuestionTypeLabel = (type: string) => {
  switch (type) {
    case 'single':
      return '单选题';
    case 'multiple':
      return '多选题';
    case 'judge':
      return '判断题';
    case 'fill':
      return '填空题';
    default:
      return type;
  }
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};
