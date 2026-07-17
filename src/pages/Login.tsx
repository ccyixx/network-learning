import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useStore } from '@/store/useStore';

export const Login = () => {
  const navigate = useNavigate();
  const { login, isLoggedIn } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  if (isLoggedIn) {
    navigate('/');
    return null;
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('请填写邮箱和密码');
      return;
    }
    
    login(email, password);
    
    setTimeout(() => {
      if (isLoggedIn) {
        navigate('/');
      } else {
        setError('邮箱或密码错误，请使用 test@example.com / 123456');
      }
    }, 100);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">欢迎回来</h1>
          <p className="text-text-secondary">登录您的账户，继续学习之旅</p>
        </div>
        
        <div className="bg-bg-card rounded-2xl border border-border p-8 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">邮箱</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="请输入邮箱"
                  className="w-full pl-10 pr-4 py-3 bg-bg-dark border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入密码"
                  className="w-full pl-10 pr-12 py-3 bg-bg-dark border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            {error && (
              <div className="flex items-center gap-2 text-error text-sm">
                <span className="w-5 h-5 rounded-full bg-error/20 flex items-center justify-center text-xs">!</span>
                {error}
              </div>
            )}
            
            <Button type="submit" variant="primary" size="lg" className="w-full">
              登录
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <div className="text-center text-text-secondary text-sm">
              还没有账户？
              <Link to="/register" className="text-primary hover:underline ml-1">
                立即注册
              </Link>
            </div>
            
            <div className="text-center text-text-muted text-xs">
              测试账户：test@example.com / 123456
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
