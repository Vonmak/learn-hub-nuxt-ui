import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
  provider?: 'email' | 'google' | 'github';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithOAuth: (provider: 'google' | 'github') => Promise<void>;
  signup: (name: string, email: string, password: string, role: 'student' | 'instructor') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_OAUTH_USERS: Record<'google' | 'github', User> = {
  google: { id: 'google_1', name: 'Alex Johnson', email: 'alex@gmail.com', role: 'student', provider: 'google' },
  github: { id: 'github_1', name: 'Sam Rivera', email: 'sam@github.com', role: 'student', provider: 'github' },
};

function loadUser(): User | null {
  try {
    const stored = localStorage.getItem('lh_user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUser);

  useEffect(() => {
    if (user) {
      localStorage.setItem('lh_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('lh_user');
    }
  }, [user]);

  const login = async (email: string, _password: string) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    if (email === 'admin@learnhub.com') {
      setUser({ id: 'admin_1', name: 'Admin User', email, role: 'admin', provider: 'email' });
      return;
    }
    if (email.toLowerCase().includes('instructor')) {
      setUser({ id: 'inst_1', name: 'Dr. Angela Yu', email, role: 'instructor', provider: 'email' });
      return;
    }
    setUser({ id: '1', name: 'John Doe', email, role: 'student', provider: 'email' });
  };

  const loginWithOAuth = async (provider: 'google' | 'github') => {
    await new Promise(resolve => setTimeout(resolve, 800));
    setUser({ ...MOCK_OAUTH_USERS[provider] });
  };

  const signup = async (name: string, email: string, _password: string, role: 'student' | 'instructor') => {
    await new Promise(resolve => setTimeout(resolve, 600));
    setUser({ id: `user_${Date.now()}`, name, email, role, provider: 'email' });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, loginWithOAuth, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
