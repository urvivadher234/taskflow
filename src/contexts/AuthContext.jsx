import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('task_app_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const getUsers = () => {
    const users = localStorage.getItem('task_app_users');
    return users ? JSON.parse(users) : [];
  };

  const signup = (username, password) => {
    const users = getUsers();
    if (users.find(u => u.username === username)) {
      return { success: false, error: 'User already exists' };
    }
    
    const newUser = { username, password, id: Date.now() };
    users.push(newUser);
    localStorage.setItem('task_app_users', JSON.stringify(users));
    
    // Auto login after signup
    const { password: _, ...userWithoutPassword } = newUser;
    setCurrentUser(userWithoutPassword);
    localStorage.setItem('task_app_user', JSON.stringify(userWithoutPassword));
    return { success: true };
  };

  const login = (username, password) => {
    const users = getUsers();
    const user = users.find(u => u.username === username);
    
    if (!user) {
      return { success: false, error: 'Invalid username or password' };
    }
    
    if (user.password !== password) {
      return { success: false, error: 'Invalid username or password' };
    }
    
    const { password: _, ...userWithoutPassword } = user;
    setCurrentUser(userWithoutPassword);
    localStorage.setItem('task_app_user', JSON.stringify(userWithoutPassword));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('task_app_user');
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
