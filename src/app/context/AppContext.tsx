import { createContext, useContext, useState, ReactNode } from 'react';

export interface Course {
  id: string;
  image: string;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  price: string;
  level: string;
  category: string;
  description?: string;
  curriculum?: Array<{ title: string; lessons: string[] }>;
  learningOutcomes?: string[];
  requirements?: string[];
}

interface CartItem extends Course {
  addedAt: Date;
}

interface AppContextType {
  enrolledCourses: Course[];
  cart: CartItem[];
  wishlist: Course[];
  enrollInCourse: (course: Course) => void;
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  addToWishlist: (course: Course) => void;
  removeFromWishlist: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  isInCart: (courseId: string) => boolean;
  isInWishlist: (courseId: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Course[]>([]);

  const enrollInCourse = (course: Course) => {
    if (!enrolledCourses.find(c => c.id === course.id)) {
      setEnrolledCourses([...enrolledCourses, course]);
      // Remove from cart if present
      setCart(cart.filter(item => item.id !== course.id));
    }
  };

  const addToCart = (course: Course) => {
    if (!cart.find(item => item.id === course.id) && !enrolledCourses.find(c => c.id === course.id)) {
      setCart([...cart, { ...course, addedAt: new Date() }]);
    }
  };

  const removeFromCart = (courseId: string) => {
    setCart(cart.filter(item => item.id !== courseId));
  };

  const addToWishlist = (course: Course) => {
    if (!wishlist.find(c => c.id === course.id)) {
      setWishlist([...wishlist, course]);
    }
  };

  const removeFromWishlist = (courseId: string) => {
    setWishlist(wishlist.filter(c => c.id !== courseId));
  };

  const isEnrolled = (courseId: string) => {
    return enrolledCourses.some(c => c.id === courseId);
  };

  const isInCart = (courseId: string) => {
    return cart.some(item => item.id === courseId);
  };

  const isInWishlist = (courseId: string) => {
    return wishlist.some(c => c.id === courseId);
  };

  return (
    <AppContext.Provider value={{
      enrolledCourses,
      cart,
      wishlist,
      enrollInCourse,
      addToCart,
      removeFromCart,
      addToWishlist,
      removeFromWishlist,
      isEnrolled,
      isInCart,
      isInWishlist
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
