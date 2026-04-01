import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useAuth } from '../context/AuthContext';

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthDialog({ open, onOpenChange }: AuthDialogProps) {
  const { login, signup } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupRole, setSignupRole] = useState<'student' | 'instructor'>('student');

  // Real-time validation
  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email === '';
  const isValidPassword = (pwd: string) => pwd.length >= 6 || pwd === '';
  const isValidName = (name: string) => name.trim().length >= 2 || name === '';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      await login(loginEmail, loginPassword);
      onOpenChange(false);
      setLoginEmail('');
      setLoginPassword('');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      await signup(signupName, signupEmail, signupPassword, signupRole);
      onOpenChange(false);
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
    } catch (err) {
      setError('Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Welcome to LearnHub</DialogTitle>
          <DialogDescription>
            Sign in to access your courses or create a new account
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-6 mt-6">
              <div className="relative">
                <Input
                  id="login-email"
                  type="email"
                  placeholder="your@email.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidEmail(loginEmail) && loginEmail ? 'border-red-500 ring-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'}`}
                />
                <Label 
                  htmlFor="login-email"
                  className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600"
                >
                  Email
                </Label>
                {!isValidEmail(loginEmail) && loginEmail && (
                  <p className="absolute -bottom-5 left-1 text-xs text-red-500">Please enter a valid email.</p>
                )}
              </div>
              <div className="relative">
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidPassword(loginPassword) && loginPassword ? 'border-red-500 ring-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'}`}
                />
                <Label 
                  htmlFor="login-password"
                  className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600"
                >
                  Password
                </Label>
                {!isValidPassword(loginPassword) && loginPassword && (
                  <p className="absolute -bottom-5 left-1 text-xs text-red-500">Password must be at least 6 characters.</p>
                )}
              </div>
              {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-6 mt-6">
              <div className="relative">
                <Input
                  id="signup-name"
                  type="text"
                  placeholder="John Doe"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                  className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidName(signupName) && signupName ? 'border-red-500 ring-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'}`}
                />
                <Label 
                  htmlFor="signup-name" 
                  className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600"
                >
                  Full Name
                </Label>
                {!isValidName(signupName) && signupName && (
                  <p className="absolute -bottom-5 left-1 text-xs text-red-500">Name is too short.</p>
                )}
              </div>
              <div className="relative">
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="your@email.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                  className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidEmail(signupEmail) && signupEmail ? 'border-red-500 ring-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'}`}
                />
                <Label 
                  htmlFor="signup-email" 
                  className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600"
                >
                  Email
                </Label>
                {!isValidEmail(signupEmail) && signupEmail && (
                  <p className="absolute -bottom-5 left-1 text-xs text-red-500">Please enter a valid email.</p>
                )}
              </div>
              <div className="relative mb-8">
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                  className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidPassword(signupPassword) && signupPassword ? 'border-red-500 ring-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'}`}
                />
                <Label 
                  htmlFor="signup-password" 
                  className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600"
                >
                  Password
                </Label>
                {!isValidPassword(signupPassword) && signupPassword && (
                  <p className="absolute -bottom-5 left-1 text-xs text-red-500">Password must be at least 6 characters.</p>
                )}
              </div>
              <div>
                <Label>I want to</Label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="student"
                      checked={signupRole === 'student'}
                      onChange={(e) => setSignupRole(e.target.value as 'student')}
                      className="w-4 h-4"
                    />
                    <span>Learn</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="instructor"
                      checked={signupRole === 'instructor'}
                      onChange={(e) => setSignupRole(e.target.value as 'instructor')}
                      className="w-4 h-4"
                    />
                    <span>Teach</span>
                  </label>
                </div>
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
