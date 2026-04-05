import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

export function AuthDialog({ open, onOpenChange }: AuthDialogProps) {
  const { login, loginWithOAuth, signup } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'github' | null>(null);
  const [error, setError] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupRole, setSignupRole] = useState<'student' | 'instructor'>('student');

  const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e === '';
  const isValidPassword = (p: string) => p.length >= 6 || p === '';
  const isValidName = (n: string) => n.trim().length >= 2 || n === '';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(loginEmail, loginPassword);
      toast.success('Welcome back!');
      onOpenChange(false);
      setLoginEmail(''); setLoginPassword('');
    } catch {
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
      toast.success('Account created! Welcome to LearnHub.');
      onOpenChange(false);
      setSignupName(''); setSignupEmail(''); setSignupPassword('');
    } catch {
      setError('Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'github') => {
    setOauthLoading(provider);
    try {
      await loginWithOAuth(provider);
      toast.success(`Signed in with ${provider === 'google' ? 'Google' : 'GitHub'}!`);
      onOpenChange(false);
    } catch {
      toast.error('OAuth sign-in failed.');
    } finally {
      setOauthLoading(null);
    }
  };

  const OAuthButtons = () => (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        className="w-full flex items-center gap-3"
        disabled={!!oauthLoading}
        onClick={() => handleOAuth('google')}
      >
        {oauthLoading === 'google' ? (
          <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
        ) : <GoogleIcon />}
        Continue with Google
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full flex items-center gap-3"
        disabled={!!oauthLoading}
        onClick={() => handleOAuth('github')}
      >
        {oauthLoading === 'github' ? (
          <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
        ) : <GithubIcon />}
        Continue with GitHub
      </Button>
      <div className="flex items-center gap-3 my-2">
        <Separator className="flex-1" />
        <span className="text-xs text-gray-400">or</span>
        <Separator className="flex-1" />
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Welcome to LearnHub</DialogTitle>
          <DialogDescription>Sign in to access your courses or create a new account</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          {/* Login */}
          <TabsContent value="login">
            <div className="mt-4">
              <OAuthButtons />
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="relative">
                  <Input
                    id="login-email" type="email" placeholder="your@email.com"
                    value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required
                    className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidEmail(loginEmail) && loginEmail ? 'border-red-500' : 'focus-visible:ring-blue-500'}`}
                  />
                  <Label htmlFor="login-email" className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600">Email</Label>
                  {!isValidEmail(loginEmail) && loginEmail && <p className="text-xs text-red-500 mt-1">Enter a valid email.</p>}
                </div>
                <div className="relative">
                  <Input
                    id="login-password" type="password" placeholder="••••••••"
                    value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required
                    className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidPassword(loginPassword) && loginPassword ? 'border-red-500' : 'focus-visible:ring-blue-500'}`}
                  />
                  <Label htmlFor="login-password" className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600">Password</Label>
                  {!isValidPassword(loginPassword) && loginPassword && <p className="text-xs text-red-500 mt-1">Min 6 characters.</p>}
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <p className="text-xs text-gray-400">Hint: admin@learnhub.com → admin · any email with "instructor" → instructor</p>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                  {isLoading ? 'Signing in…' : 'Sign In'}
                </Button>
              </form>
            </div>
          </TabsContent>

          {/* Signup */}
          <TabsContent value="signup">
            <div className="mt-4">
              <OAuthButtons />
              <form onSubmit={handleSignup} className="space-y-5">
                <div className="relative">
                  <Input
                    id="signup-name" type="text" placeholder="John Doe"
                    value={signupName} onChange={e => setSignupName(e.target.value)} required
                    className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidName(signupName) && signupName ? 'border-red-500' : 'focus-visible:ring-blue-500'}`}
                  />
                  <Label htmlFor="signup-name" className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600">Full Name</Label>
                  {!isValidName(signupName) && signupName && <p className="text-xs text-red-500 mt-1">Name too short.</p>}
                </div>
                <div className="relative">
                  <Input
                    id="signup-email" type="email" placeholder="your@email.com"
                    value={signupEmail} onChange={e => setSignupEmail(e.target.value)} required
                    className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidEmail(signupEmail) && signupEmail ? 'border-red-500' : 'focus-visible:ring-blue-500'}`}
                  />
                  <Label htmlFor="signup-email" className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600">Email</Label>
                </div>
                <div className="relative">
                  <Input
                    id="signup-password" type="password" placeholder="••••••••"
                    value={signupPassword} onChange={e => setSignupPassword(e.target.value)} required
                    className={`peer h-12 pt-4 pb-2 bg-transparent placeholder-transparent ${!isValidPassword(signupPassword) && signupPassword ? 'border-red-500' : 'focus-visible:ring-blue-500'}`}
                  />
                  <Label htmlFor="signup-password" className="absolute left-3 -top-2.5 bg-white px-1 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600">Password (min 6 chars)</Label>
                </div>
                <div>
                  <Label>I want to</Label>
                  <div className="flex gap-4 mt-2">
                    {(['student', 'instructor'] as const).map(role => (
                      <label key={role} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="role" value={role} checked={signupRole === role}
                          onChange={() => setSignupRole(role)} className="w-4 h-4" />
                        <span className="capitalize">{role === 'student' ? 'Learn' : 'Teach'}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                  {isLoading ? 'Creating account…' : 'Create Account'}
                </Button>
              </form>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
