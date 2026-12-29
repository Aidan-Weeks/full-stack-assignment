import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import StartPage from './pages/startPage';
import LoginPage from './pages/loginPage';
import SignupPage from './pages/signupPage';
import WorkoutsPage from './pages/workoutsPage';
import ProfilePage from './pages/profilePage';
import AuthContextProvider from './contexts/authContext';

const App = () => (
  <BrowserRouter>
    <AuthContextProvider>
      <Routes>
      <Route path="/" element={<StartPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/workouts" element={<WorkoutsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AuthContextProvider>
  </BrowserRouter>
);

export default App;