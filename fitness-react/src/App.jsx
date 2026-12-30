import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import AuthContextProvider from './contexts/authContext';
import ProtectedRoutes from './protectedRoutes';
import StartPage from './pages/startPage';
import LoginPage from './pages/loginPage';
import SignupPage from './pages/signupPage';
import WorkoutsPage from './pages/workoutsPage';
import ProfilePage from './pages/profilePage';
import FavouritesPage from './pages/favouritesPage';
import Header from './components/SiteHeader';
import WorkoutDetailsPage from './pages/workoutDetailsPage.jsx';
import FavouritesContextProvider from './contexts/favouritesContext';

const App = () => (
  <BrowserRouter>
    <AuthContextProvider>
       <FavouritesContextProvider>  
      <Header />
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route element={<ProtectedRoutes />}>
          <Route path="/workouts" element={<WorkoutsPage />} />
          <Route path="/workouts/:id" element={<WorkoutDetailsPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      </FavouritesContextProvider>
    </AuthContextProvider>
  </BrowserRouter>
);

export default App;