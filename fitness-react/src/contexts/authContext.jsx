import { createContext, useState } from 'react';
import { login } from '../api/auth-api';
import { useQueryClient } from '@tanstack/react-query';

export const AuthContext = createContext(null);

const AuthContextProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userName, setUserName] = useState(localStorage.getItem('userName') ?? '');

  const authenticate = async (username, password) => {
    const result = await login(username, password);
    localStorage.setItem('token', result.token);
    localStorage.setItem('userName', username);
    setToken(result.token);
    setUserName(username);
  };

  const signout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setToken(null);
    setUserName('');
    queryClient.clear();
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: token !== null, userName, authenticate, signout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;