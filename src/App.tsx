import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { QuestionBank } from '@/pages/QuestionBank';
import { Quiz } from '@/pages/Quiz';
import { Profile } from '@/pages/Profile';
import { Ranking } from '@/pages/Ranking';
import { Achievements } from '@/pages/Achievements';
import { Resources } from '@/pages/Resources';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/questions" element={<QuestionBank />} />
        <Route path="/questions/category/:categoryId" element={<QuestionBank />} />
        <Route path="/quiz/:id" element={<Quiz />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
