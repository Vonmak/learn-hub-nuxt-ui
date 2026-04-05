import { Search, Menu, BookOpen, Bell, User, ShoppingCart, LogOut, MessageSquare, LayoutDashboard, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Badge } from './ui/badge';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface NavbarProps {
  onOpenAuth?: () => void;
}

function formatNotifTime(date: Date): string {
  const diff = Date.now() - new Date(date).getTime();
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return new Date(date).toLocaleDateString();
}

const NOTIF_ICON: Record<string, string> = {
  enrollment: '📚', lesson: '✅', quiz: '📝', message: '💬',
  payment: '💳', certificate: '🏆', coupon: '🏷️',
};

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartBouncing, setIsCartBouncing] = useState(false);

  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const {
    cart, getUnreadCount, notifications, markNotificationRead,
    markAllNotificationsRead, getUnreadNotificationCount,
  } = useApp();

  const unreadMessages = isAuthenticated && user ? getUnreadCount(user.id) : 0;
  const unreadNotifCount = getUnreadNotificationCount();
  const isInstructor = user?.role === 'instructor';
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (cart.length > 0) {
      setIsCartBouncing(true);
      const t = setTimeout(() => setIsCartBouncing(false), 300);
      return () => clearTimeout(t);
    }
  }, [cart.length]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-semibold text-gray-900">LearnHub</span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text" placeholder="Search for courses..."
                value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </form>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-2">
            <Link to="/courses" className="hidden md:block text-gray-700 hover:text-blue-600 transition-colors px-2">Explore</Link>
            {isAuthenticated && !isInstructor && !isAdmin && (
              <Link to="/my-learning" className="hidden md:block text-gray-700 hover:text-blue-600 transition-colors px-2">My Learning</Link>
            )}
            {isInstructor && (
              <Link to="/instructor/dashboard" className="hidden md:flex items-center gap-1.5 text-gray-700 hover:text-blue-600 transition-colors px-2">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" className="hidden md:flex items-center gap-1.5 text-red-600 hover:text-red-700 transition-colors px-2 font-medium">
                <Shield className="w-4 h-4" /> Admin
              </Link>
            )}

            {/* Messages */}
            {isAuthenticated && (
              <Link to="/messages" className="hidden md:block relative">
                <Button variant="ghost" size="icon" className="hover:scale-110 active:scale-95 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                  {unreadMessages > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center leading-none">
                      {unreadMessages}
                    </span>
                  )}
                </Button>
              </Link>
            )}

            {/* Notifications — real, from AppContext */}
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none relative hidden md:flex hover:scale-110 active:scale-95 transition-transform" aria-label="Notifications">
                <Button variant="ghost" size="icon" asChild>
                  <div>
                    <Bell className="w-5 h-5" />
                    {unreadNotifCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center leading-none animate-pulse">
                        {unreadNotifCount > 9 ? '9+' : unreadNotifCount}
                      </span>
                    )}
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto">
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="font-semibold text-sm">Notifications</span>
                  {unreadNotifCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <DropdownMenuSeparator />
                {notifications.length === 0 ? (
                  <div className="p-4 text-sm text-center text-gray-500">No notifications</div>
                ) : (
                  notifications.slice(0, 15).map(notif => (
                    <DropdownMenuItem
                      key={notif.id}
                      className={`flex items-start gap-2.5 p-3 cursor-pointer ${notif.read ? 'opacity-60' : 'bg-blue-50/60'}`}
                      onClick={() => {
                        markNotificationRead(notif.id);
                        if (notif.link) navigate(notif.link);
                      }}
                    >
                      <span className="text-base mt-0.5 flex-shrink-0">{NOTIF_ICON[notif.type] ?? '🔔'}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 leading-snug">{notif.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-snug line-clamp-2">{notif.body}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{formatNotifTime(notif.timestamp)}</p>
                      </div>
                      {!notif.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />}
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Cart */}
            <Link to="/cart">
              <Button variant="ghost" size="icon" className={`relative transition-all duration-300 ${isCartBouncing ? 'scale-125 text-blue-600' : 'hover:scale-110 active:scale-95'}`}>
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <Badge className={`absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs transition-transform ${isCartBouncing ? 'scale-110' : ''}`}>
                    {cart.length}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User menu */}
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-1">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform relative">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {user?.name.charAt(0)}
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52">
                    <DropdownMenuLabel>
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-xs text-gray-500 font-normal capitalize">{user?.role}</p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild><Link to="/profile">My Profile</Link></DropdownMenuItem>
                    {!isAdmin && <DropdownMenuItem asChild><Link to="/my-learning">My Learning</Link></DropdownMenuItem>}
                    <DropdownMenuItem asChild><Link to="/messages">Messages {unreadMessages > 0 && `(${unreadMessages})`}</Link></DropdownMenuItem>
                    {isInstructor && <DropdownMenuItem asChild><Link to="/instructor/dashboard">Instructor Dashboard</Link></DropdownMenuItem>}
                    {isAdmin && <DropdownMenuItem asChild><Link to="/admin">Admin Panel</Link></DropdownMenuItem>}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                      <LogOut className="w-4 h-4 mr-2" /> Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Button onClick={onOpenAuth} className="hidden md:inline-flex bg-blue-600 hover:bg-blue-700">Sign In</Button>
            )}

            {/* Mobile menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader>
                <div className="flex flex-col gap-4 mt-6">
                  <form onSubmit={handleSearch} className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text" placeholder="Search courses..."
                      value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </form>
                  <Link to="/courses" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">Explore Courses</Link>
                  {isAuthenticated ? (
                    <>
                      {!isAdmin && <Link to="/my-learning" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">My Learning</Link>}
                      <Link to="/messages" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600 flex items-center gap-2">
                        Messages {unreadMessages > 0 && <Badge className="text-xs">{unreadMessages}</Badge>}
                      </Link>
                      {isInstructor && <Link to="/instructor/dashboard" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600 flex items-center gap-2"><LayoutDashboard className="w-4 h-4" /> Dashboard</Link>}
                      {isAdmin && <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="py-2 text-red-600 font-medium flex items-center gap-2"><Shield className="w-4 h-4" /> Admin Panel</Link>}
                      <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">My Profile</Link>
                      <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-blue-600">Cart ({cart.length})</Link>
                      <div className="pt-4 border-t">
                        <p className="text-sm text-gray-600 mb-2">{user?.name} <span className="capitalize text-gray-400">({user?.role})</span></p>
                        <Button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} variant="outline" className="w-full">Logout</Button>
                      </div>
                    </>
                  ) : (
                    <Button onClick={() => { onOpenAuth?.(); setMobileMenuOpen(false); }} className="bg-blue-600 hover:bg-blue-700">Sign In</Button>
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
