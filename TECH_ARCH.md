## 1. 架构设计

```mermaid
flowchart TD
    subgraph Frontend
        A[React Components] --> B[React Hooks]
        B --> C[State Management]
        C --> D[API Layer]
    end
    
    subgraph Backend
        E[Supabase Auth]
        F[Supabase Database]
        G[Supabase Storage]
    end
    
    subgraph External Services
        H[Vite Build]
        I[CDN]
    end
    
    D --> E
    D --> F
    D --> G
    A --> H
    H --> I
```

## 2. 技术描述

- **Frontend**: React@18 + tailwindcss@3 + vite@6
- **State Management**: React Context + useState/useReducer
- **UI Components**: Lucide React icons
- **Routing**: React Router v6
- **Backend**: Supabase (Auth, Database, Storage)
- **Build Tool**: Vite
- **Language**: TypeScript

## 3. 路由定义

| 路由 | 组件 | 说明 |
|------|------|------|
| `/` | Home | 首页 |
| `/login` | Login | 登录页 |
| `/register` | Register | 注册页 |
| `/questions` | QuestionBank | 题库中心 |
| `/questions/category/:id` | QuestionCategory | 分类题库 |
| `/quiz/:id` | Quiz | 答题页面 |
| `/profile` | Profile | 个人中心 |
| `/ranking` | Ranking | 排行榜 |
| `/resources` | Resources | 学习资料 |
| `/achievements` | Achievements | 成就系统 |

## 4. 数据模型DDL

```sql
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    icon VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES categories(id),
    type VARCHAR(20) NOT NULL CHECK (type IN ('single', 'multiple', 'judge', 'fill')),
    difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
    content TEXT NOT NULL,
    answer VARCHAR(500) NOT NULL,
    analysis TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE options (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
    label VARCHAR(10) NOT NULL,
    content VARCHAR(500) NOT NULL
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    username VARCHAR(100) NOT NULL,
    avatar VARCHAR(500),
    level INT DEFAULT 1,
    experience INT DEFAULT 0,
    vip BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP
);

CREATE TABLE answer_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    question_id UUID REFERENCES questions(id),
    user_answer VARCHAR(500),
    is_correct BOOLEAN,
    time_spent INT,
    answered_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    question_id UUID REFERENCES questions(id),
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, question_id)
);

CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    icon VARCHAR(100),
    condition_type VARCHAR(50) NOT NULL,
    condition_value INT NOT NULL,
    reward INT DEFAULT 0
);

CREATE TABLE achievement_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    achievement_id UUID REFERENCES achievements(id),
    unlocked BOOLEAN DEFAULT FALSE,
    unlocked_at TIMESTAMP,
    current_progress INT DEFAULT 0,
    UNIQUE(user_id, achievement_id)
);

CREATE TABLE learning_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    date DATE NOT NULL,
    duration INT DEFAULT 0,
    questions_count INT DEFAULT 0,
    correct_count INT DEFAULT 0,
    UNIQUE(user_id, date)
);

CREATE TABLE daily_challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id UUID REFERENCES questions(id),
    date DATE NOT NULL,
    UNIQUE(date)
);

CREATE TABLE user_challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    challenge_id UUID REFERENCES daily_challenges(id),
    completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMP
);
```

## 5. 组件结构

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── ProgressBar.tsx
│   │   └── Badge.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── DailyChallenge.tsx
│   │   ├── LearningProgress.tsx
│   │   ├── HotCategories.tsx
│   │   └── AchievementShowcase.tsx
│   ├── question/
│   │   ├── CategoryNav.tsx
│   │   ├── QuestionList.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── QuizQuestion.tsx
│   │   ├── QuizOptions.tsx
│   │   └── QuizResult.tsx
│   ├── profile/
│   │   ├── LevelInfo.tsx
│   │   ├── LearningStats.tsx
│   │   ├── WrongBook.tsx
│   │   ├── Favorites.tsx
│   │   └── History.tsx
│   ├── ranking/
│   │   ├── RankingList.tsx
│   │   └── UserRankItem.tsx
│   └── achievement/
│       ├── AchievementList.tsx
│       └── AchievementCard.tsx
├── pages/
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── QuestionBank.tsx
│   ├── QuestionCategory.tsx
│   ├── Quiz.tsx
│   ├── Profile.tsx
│   ├── Ranking.tsx
│   ├── Resources.tsx
│   └── Achievements.tsx
├── context/
│   ├── AuthContext.tsx
│   └── UserContext.tsx
├── hooks/
│   ├── useAuth.ts
│   ├── useQuestions.ts
│   └── useUser.ts
├── utils/
│   ├── supabase.ts
│   ├── constants.ts
│   └── helpers.ts
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 6. API定义

### 6.1 用户认证

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /auth/signup | 用户注册 |
| POST | /auth/signin | 用户登录 |
| POST | /auth/signout | 用户登出 |
| GET | /auth/user | 获取当前用户 |

### 6.2 题目相关

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /questions | 获取题目列表 |
| GET | /questions/:id | 获取单个题目 |
| GET | /questions/category/:id | 获取分类题目 |
| GET | /categories | 获取分类列表 |

### 6.3 答题记录

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /answer-records | 创建答题记录 |
| GET | /answer-records/user/:id | 获取用户答题记录 |
| GET | /answer-records/user/:id/wrong | 获取用户错题 |

### 6.4 用户数据

| 方法 | 路径 | 说明 |
|------|------|------|
| PUT | /users/:id | 更新用户信息 |
| PUT | /users/:id/experience | 更新经验值 |
| GET | /users/:id/stats | 获取用户统计 |

### 6.5 收藏

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /collections | 添加收藏 |
| DELETE | /collections/:id | 删除收藏 |
| GET | /collections/user/:id | 获取用户收藏 |

### 6.6 成就

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /achievements | 获取所有成就 |
| GET | /achievements/user/:id | 获取用户成就 |
| POST | /achievements/user/:id/check | 检查成就解锁 |

### 6.7 排行榜

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /ranking/experience | 经验排行榜 |
| GET | /ranking/questions | 答题排行榜 |
| GET | /ranking/accuracy | 正确率排行榜 |

### 6.8 每日挑战

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /daily-challenge | 获取今日挑战 |
| POST | /daily-challenge/complete | 完成挑战 |

## 7. 权限策略

```sql
CREATE POLICY "Users can view public categories" ON categories
    FOR SELECT USING (true);

CREATE POLICY "Users can view public questions" ON questions
    FOR SELECT USING (true);

CREATE POLICY "Users can view options" ON options
    FOR SELECT USING (true);

CREATE POLICY "Users can insert answer records" ON answer_records
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own answer records" ON answer_records
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert collections" ON collections
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own collections" ON collections
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own collections" ON collections
    FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can update their profile" ON users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view their own stats" ON learning_records
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view all achievements" ON achievements
    FOR SELECT USING (true);

CREATE POLICY "Users can view their own achievements" ON achievement_users
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view leaderboard" ON users
    FOR SELECT USING (true);
```

## 8. 初始化数据

```sql
INSERT INTO categories (name, description, icon) VALUES
('数据结构', '数组、链表、栈、队列、树、图等数据结构知识', 'database'),
('算法', '排序、查找、动态规划、贪心算法等', 'code'),
('操作系统', '进程管理、内存管理、文件系统等', 'cpu'),
('计算机网络', 'TCP/IP、HTTP、网络协议等', 'globe'),
('数据库', 'SQL、关系型数据库、NoSQL等', 'table'),
('编程语言', 'Python、Java、C++等编程语言基础', 'languages'),
('软件工程', '软件开发流程、设计模式、测试等', 'git-branch'),
('计算机组成原理', 'CPU、内存、存储、指令系统等', 'cpu');

INSERT INTO achievements (name, description, icon, condition_type, condition_value, reward) VALUES
('初试锋芒', '完成第一道题目', 'star', 'first_answer', 1, 10),
('勤奋学习', '累计答题100道', 'book-open', 'total_answers', 100, 50),
('百发百中', '连续答对10道题', 'target', 'consecutive_correct', 10, 30),
('学霸之路', '达到5级', 'graduation-cap', 'level_up', 5, 100),
('坚持不懈', '连续签到7天', 'calendar-check', 'streak_days', 7, 100),
('知识渊博', '完成所有分类的题目', 'award', 'complete_category', 8, 200),
('分享达人', '分享一次学习成果', 'share-2', 'share_count', 1, 20),
('错题克星', '复习并答对所有错题', 'check-circle', 'fix_wrong', 100, 100);
```