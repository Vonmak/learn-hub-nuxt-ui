import { Search, Menu, BookOpen, Bell, User, ShoppingCart, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface NavbarProps {
  onOpenAuth?: () => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartBouncing, setIsCartBouncing] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Welcome to LearnHub!', read: false },
    { id: 2, text: 'New React course available', read: false },
    { id: 3, text: 'Your certificate is ready', read: true },
  ]);
  const unreadCount = notifications.filter(n => !n.read).length;

  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { cart } = useApp();

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  useEffect(() => {
    if (cart.length > 0) {
      setIsCartBouncing(true);
      const timer = setTimeout(() => setIsCartBouncing(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cart.length]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-semibold text-gray-900">LearnHub</span>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </form>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-4">
            <Link to="/courses" className="hidden md:block text-gray-700 hover:text-blue-600 transition-colors">
              Explore
            </Link>
            {isAuthenticated && (
              <Link to="/my-learning" className="hidden md:block text-gray-700 hover:text-blue-600 transition-colors">
                My Learning
              </Link>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none relative hidden md:flex hover:scale-110 active:scale-95 transition-transform" aria-label="Notifications">
                <Button variant="ghost" size="icon" asChild>
                  <div>
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    )}
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel className="font-semibold">Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <DropdownMenuItem 
                      key={notif.id} 
                      className={`flex flex-col items-start p-3 cursor-pointer ${notif.read ? 'opacity-60' : 'bg-blue-50/50'}`}
                      onClick={() => markAsRead(notif.id)}
                    >
                      <span className="text-sm">{notif.text}</span>
                      <span className="text-xs text-gray-400 mt-1">Just now</span>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <div className="p-4 text-sm text-center text-gray-500">
                    No new notifications
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/cart">
              <Button variant="ghost" size="icon" className={`relative transition-all duration-300 ${isCartBouncing ? 'scale-125 text-blue-600' : 'hover:scale-110 active:scale-95'}`}>
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <Badge className={`absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs transition-transform duration-300 ${isCartBouncing ? 'scale-110' : ''}`}>
                    {cart.length}
                  </Badge>
                )}
              </Button>
            </Link>
            
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/profile">
                  <Button variant="ghost" size="icon" title="My Profile" className="hover:scale-110 transition-transform">
                    <User className="w-5 h-5" />
                  </Button>
                </Link>
                <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <Button onClick={onOpenAuth} className="hidden md:inline-flex bg-blue-600 hover:bg-blue-700">
                Sign In
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-6">
                  {/* Mobile Search */}
                  <form onSubmit={handleSearch} className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </form>
                  
                  <Link to="/courses" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">
                    Explore Courses
                  </Link>
                  
                  {isAuthenticated ? (
                    <>
                      <Link to="/my-learning" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">
                        My Learning
                      </Link>
                      <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">
                        My Profile
                      </Link>
                      <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">
                        Cart ({cart.length})
                      </Link>
                      <div className="pt-4 border-t">
                        <p className="text-sm text-gray-600 mb-2">Logged in as {user?.name}</p>
                        <Button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} variant="outline" className="w-full">
                          Logout
                        </Button>
                      </div>
                    </>
                  ) : (
                    <Button onClick={() => { onOpenAuth?.(); setMobileMenuOpen(false); }} className="bg-blue-600 hover:bg-blue-700">
                      Sign In
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
