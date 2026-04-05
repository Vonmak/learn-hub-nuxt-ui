import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Course, Coupon, coupons as allCoupons, coursesData } from '../data/courses';

export type { Course };

// ─── Helpers ─────────────────────────────────────────────────────────────────

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return defaultValue;
    return JSON.parse(stored, (_k, v) => {
      if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v)) return new Date(v);
      return v;
    }) as T;
  } catch {
    return defaultValue;
  }
}

function parseDurationToMinutes(duration: string): number {
  const parts = duration.split(':').map(Number);
  if (parts.length === 2) return (parts[0] ?? 0) + (parts[1] ?? 0) / 60;
  if (parts.length === 3) return (parts[0] ?? 0) * 60 + (parts[1] ?? 0) + (parts[2] ?? 0) / 60;
  return 0;
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface CartItem extends Course { addedAt: Date }

export interface LessonProgress {
  courseId: string;
  lessonId: string;
  completedAt: Date;
}

export interface QuizResult {
  courseId: string;
  sectionId: string;
  quizId: string;
  score: number;
  total: number;
  completedAt: Date;
}

export type NotificationType = 'enrollment' | 'lesson' | 'quiz' | 'message' | 'payment' | 'certificate' | 'coupon';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  timestamp: Date;
  link?: string;
}

export interface Order {
  id: string;
  receiptId: string;
  courses: Course[];
  subtotal: number;
  discountAmount: number;
  total: number;
  couponCode?: string;
  date: Date;
}

export interface Certificate {
  id: string;
  courseId: string;
  courseTitle: string;
  instructor: string;
  userId: string;
  userName: string;
  issuedAt: Date;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: Date;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participantNames: string[];
  messages: Message[];
}

export interface InstructorCourse extends Course {
  createdAt: Date;
  revenue: number;
  enrollmentCount: number;
}

// ─── Context Type ─────────────────────────────────────────────────────────────

interface AppContextType {
  // Core
  enrolledCourses: Course[];
  cart: CartItem[];
  wishlist: Course[];

  // Progress
  lessonProgress: LessonProgress[];
  quizResults: QuizResult[];

  // Social
  conversations: Conversation[];
  reviews: Review[];

  // Commerce
  orders: Order[];
  certificates: Certificate[];
  instructorCourses: InstructorCourse[];
  appliedCoupon: Coupon | null;

  // Notifications
  notifications: AppNotification[];

  // ─── Methods ───────────────────────────────────────────────────────────────

  enrollInCourse: (course: Course) => void;
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  addToWishlist: (course: Course) => void;
  removeFromWishlist: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  isInCart: (courseId: string) => boolean;
  isInWishlist: (courseId: string) => boolean;

  markLessonComplete: (courseId: string, lessonId: string) => void;
  isLessonComplete: (courseId: string, lessonId: string) => boolean;
  getCourseProgress: (courseId: string, totalLessons: number) => number;
  getLastLesson: (courseId: string) => string | null;
  getTotalWatchMinutes: () => number;

  saveQuizResult: (result: Omit<QuizResult, 'completedAt'>) => void;
  getQuizResult: (courseId: string, quizId: string) => QuizResult | null;

  placeOrder: (courses: Course[], subtotal: number, discountAmount: number, total: number, couponCode?: string) => Order;

  getCertificate: (courseId: string) => Certificate | null;

  addReview: (courseId: string, userId: string, userName: string, rating: number, comment: string) => void;
  getCourseReviews: (courseId: string) => Review[];
  hasReviewed: (courseId: string, userId: string) => boolean;

  sendMessage: (senderId: string, senderName: string, receiverId: string, receiverName: string, content: string) => void;
  getConversation: (userId: string, otherId: string) => Conversation | null;
  getUnreadCount: (userId: string) => number;
  markConversationRead: (conversationId: string, userId: string) => void;

  createInstructorCourse: (course: Omit<InstructorCourse, 'id' | 'createdAt' | 'revenue' | 'enrollmentCount'>) => void;
  updateInstructorCourse: (courseId: string, updates: Partial<InstructorCourse>) => void;

  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  getDiscountedTotal: (total: number) => number;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  getUnreadNotificationCount: () => number;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEMO_CONVERSATIONS: Conversation[] = [
  {
    id: '1_inst_1',
    participantIds: ['1', 'inst_1'],
    participantNames: ['John Doe', 'Dr. Angela Yu'],
    messages: [
      {
        id: 'msg_1',
        senderId: 'inst_1',
        senderName: 'Dr. Angela Yu',
        receiverId: '1',
        receiverName: 'John Doe',
        content: 'Welcome to the Web Development Bootcamp! Feel free to ask any questions.',
        timestamp: new Date(Date.now() - 86400000),
        read: true,
      },
      {
        id: 'msg_2',
        senderId: '1',
        senderName: 'John Doe',
        receiverId: 'inst_1',
        receiverName: 'Dr. Angela Yu',
        content: 'Thank you! I have a question about the React section.',
        timestamp: new Date(Date.now() - 3600000),
        read: false,
      },
    ],
  },
];

export function AppProvider({ children }: { children: ReactNode }) {

  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>(() => loadFromStorage('lh_enrolled', []));
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage('lh_cart', []));
  const [wishlist, setWishlist] = useState<Course[]>(() => loadFromStorage('lh_wishlist', []));
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>(() => loadFromStorage('lh_progress', []));
  const [quizResults, setQuizResults] = useState<QuizResult[]>(() => loadFromStorage('lh_quizzes', []));
  const [orders, setOrders] = useState<Order[]>(() => loadFromStorage('lh_orders', []));
  const [certificates, setCertificates] = useState<Certificate[]>(() => loadFromStorage('lh_certs', []));
  const [reviews, setReviews] = useState<Review[]>(() => loadFromStorage('lh_reviews', []));
  const [conversations, setConversations] = useState<Conversation[]>(() =>
    loadFromStorage('lh_convs', DEMO_CONVERSATIONS)
  );
  const [instructorCourses, setInstructorCourses] = useState<InstructorCourse[]>(() => loadFromStorage('lh_inst_courses', []));
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    loadFromStorage('lh_notifs', [
      {
        id: 'notif_welcome',
        type: 'enrollment' as NotificationType,
        title: 'Welcome to LearnHub!',
        body: 'Start learning today. Browse our catalog of 8 expert-led courses.',
        read: false,
        timestamp: new Date(Date.now() - 3600000),
        link: '/courses',
      },
    ])
  );

  // ─── Persistence ─────────────────────────────────────────────────────────────

  useEffect(() => { localStorage.setItem('lh_enrolled', JSON.stringify(enrolledCourses)); }, [enrolledCourses]);
  useEffect(() => { localStorage.setItem('lh_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('lh_wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('lh_progress', JSON.stringify(lessonProgress)); }, [lessonProgress]);
  useEffect(() => { localStorage.setItem('lh_quizzes', JSON.stringify(quizResults)); }, [quizResults]);
  useEffect(() => { localStorage.setItem('lh_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('lh_certs', JSON.stringify(certificates)); }, [certificates]);
  useEffect(() => { localStorage.setItem('lh_reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('lh_convs', JSON.stringify(conversations)); }, [conversations]);
  useEffect(() => { localStorage.setItem('lh_inst_courses', JSON.stringify(instructorCourses)); }, [instructorCourses]);
  useEffect(() => { localStorage.setItem('lh_notifs', JSON.stringify(notifications)); }, [notifications]);

  // ─── Notification helper ──────────────────────────────────────────────────────

  const pushNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    setNotifications(prev => [
      {
        ...notif,
        id: `notif_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        timestamp: new Date(),
        read: false,
      },
      ...prev,
    ]);
  };

  // ─── Course enrollment ────────────────────────────────────────────────────────

  const enrollInCourse = (course: Course) => {
    if (!enrolledCourses.find(c => c.id === course.id)) {
      setEnrolledCourses(prev => [...prev, course]);
      setCart(prev => prev.filter(item => item.id !== course.id));
      pushNotification({
        type: 'enrollment',
        title: 'Enrolled successfully!',
        body: `You are now enrolled in "${course.title}".`,
        link: `/course/${course.id}`,
      });
    }
  };

  const addToCart = (course: Course) => {
    if (!cart.find(item => item.id === course.id) && !enrolledCourses.find(c => c.id === course.id)) {
      setCart(prev => [...prev, { ...course, addedAt: new Date() }]);
    }
  };

  const removeFromCart = (courseId: string) => setCart(prev => prev.filter(item => item.id !== courseId));
  const addToWishlist = (course: Course) => {
    if (!wishlist.find(c => c.id === course.id)) setWishlist(prev => [...prev, course]);
  };
  const removeFromWishlist = (courseId: string) => setWishlist(prev => prev.filter(c => c.id !== courseId));

  const isEnrolled = (courseId: string) => enrolledCourses.some(c => c.id === courseId);
  const isInCart = (courseId: string) => cart.some(item => item.id === courseId);
  const isInWishlist = (courseId: string) => wishlist.some(c => c.id === courseId);

  // ─── Progress tracking ────────────────────────────────────────────────────────

  const markLessonComplete = (courseId: string, lessonId: string) => {
    if (lessonProgress.find(p => p.courseId === courseId && p.lessonId === lessonId)) return;

    const newProgress = [...lessonProgress, { courseId, lessonId, completedAt: new Date() }];
    setLessonProgress(newProgress);

    // Find lesson title for notification
    const course = coursesData.find(c => c.id === courseId);
    const lesson = course?.curriculum?.flatMap(s => s.lessons).find(l => l.id === lessonId);
    if (lesson) {
      pushNotification({
        type: 'lesson',
        title: 'Lesson complete!',
        body: `"${lesson.title}" marked as done.`,
        link: `/course/${courseId}/lesson/${lessonId}`,
      });
    }

    // Check if entire course is now 100% complete → award certificate
    if (course?.curriculum) {
      const totalLessons = course.curriculum.flatMap(s => s.lessons).length;
      const completedCount = newProgress.filter(p => p.courseId === courseId).length;
      if (completedCount >= totalLessons && !certificates.find(c => c.courseId === courseId)) {
        const enrolledUser = enrolledCourses.find(c => c.id === courseId);
        if (enrolledUser) {
          const cert: Certificate = {
            id: `cert_${Date.now()}`,
            courseId,
            courseTitle: course.title,
            instructor: course.instructor,
            userId: 'current',
            userName: 'Student',
            issuedAt: new Date(),
          };
          setCertificates(prev => [...prev, cert]);
          pushNotification({
            type: 'certificate',
            title: 'Certificate earned! 🎉',
            body: `You completed "${course.title}". Your certificate is ready.`,
            link: '/profile',
          });
        }
      }
    }
  };

  const isLessonComplete = (courseId: string, lessonId: string) =>
    lessonProgress.some(p => p.courseId === courseId && p.lessonId === lessonId);

  const getCourseProgress = (courseId: string, totalLessons: number): number => {
    if (totalLessons === 0) return 0;
    const completed = lessonProgress.filter(p => p.courseId === courseId).length;
    return Math.round((completed / totalLessons) * 100);
  };

  const getLastLesson = (courseId: string): string | null => {
    const sorted = lessonProgress
      .filter(p => p.courseId === courseId)
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
    return sorted[0]?.lessonId ?? null;
  };

  const getTotalWatchMinutes = (): number => {
    return lessonProgress.reduce((total, progress) => {
      const course = coursesData.find(c => c.id === progress.courseId);
      const lesson = course?.curriculum?.flatMap(s => s.lessons).find(l => l.id === progress.lessonId);
      if (lesson) return total + parseDurationToMinutes(lesson.duration);
      return total;
    }, 0);
  };

  // ─── Quiz results ─────────────────────────────────────────────────────────────

  const saveQuizResult = (result: Omit<QuizResult, 'completedAt'>) => {
    const newResult = { ...result, completedAt: new Date() };
    setQuizResults(prev => {
      const idx = prev.findIndex(r => r.courseId === result.courseId && r.quizId === result.quizId);
      return idx >= 0 ? prev.map((r, i) => i === idx ? newResult : r) : [...prev, newResult];
    });
    const pct = Math.round((result.score / result.total) * 100);
    pushNotification({
      type: 'quiz',
      title: `Quiz result: ${pct}%`,
      body: `${result.score}/${result.total} correct — ${pct >= 70 ? 'Passed ✓' : 'Keep practicing'}`,
    });
  };

  const getQuizResult = (courseId: string, quizId: string): QuizResult | null =>
    quizResults.find(r => r.courseId === courseId && r.quizId === quizId) ?? null;

  // ─── Orders ───────────────────────────────────────────────────────────────────

  const placeOrder = (courses: Course[], subtotal: number, discountAmount: number, total: number, couponCode?: string): Order => {
    const order: Order = {
      id: `order_${Date.now()}`,
      receiptId: `LH-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      courses,
      subtotal,
      discountAmount,
      total,
      couponCode,
      date: new Date(),
    };
    setOrders(prev => [order, ...prev]);
    courses.forEach(c => enrollInCourse(c));
    setAppliedCoupon(null);
    pushNotification({
      type: 'payment',
      title: 'Payment confirmed!',
      body: `Receipt #${order.receiptId} — $${total.toFixed(2)} for ${courses.length} course${courses.length > 1 ? 's' : ''}.`,
      link: '/profile',
    });
    return order;
  };

  // ─── Certificates ─────────────────────────────────────────────────────────────

  const getCertificate = (courseId: string): Certificate | null =>
    certificates.find(c => c.courseId === courseId) ?? null;

  // ─── Reviews ─────────────────────────────────────────────────────────────────

  const addReview = (courseId: string, userId: string, userName: string, rating: number, comment: string) => {
    const review: Review = {
      id: `review_${Date.now()}`,
      courseId,
      userId,
      userName,
      rating,
      comment,
      date: new Date(),
    };
    setReviews(prev => [...prev, review]);
    pushNotification({
      type: 'enrollment',
      title: 'Review submitted!',
      body: `Your ${rating}★ review has been posted.`,
    });
  };

  const getCourseReviews = (courseId: string): Review[] =>
    reviews.filter(r => r.courseId === courseId);

  const hasReviewed = (courseId: string, userId: string): boolean =>
    reviews.some(r => r.courseId === courseId && r.userId === userId);

  // ─── Messaging ────────────────────────────────────────────────────────────────

  const sendMessage = (senderId: string, senderName: string, receiverId: string, receiverName: string, content: string) => {
    const msg: Message = {
      id: `msg_${Date.now()}`,
      senderId, senderName, receiverId, receiverName, content,
      timestamp: new Date(),
      read: false,
    };
    setConversations(prev => {
      const convId = [senderId, receiverId].sort().join('_');
      const existing = prev.find(c => c.id === convId);
      if (existing) return prev.map(c => c.id === convId ? { ...c, messages: [...c.messages, msg] } : c);
      return [...prev, { id: convId, participantIds: [senderId, receiverId], participantNames: [senderName, receiverName], messages: [msg] }];
    });
    pushNotification({
      type: 'message',
      title: `Message from ${senderName}`,
      body: content.length > 60 ? content.slice(0, 60) + '…' : content,
      link: '/messages',
    });
  };

  const getConversation = (userId: string, otherId: string): Conversation | null => {
    const convId = [userId, otherId].sort().join('_');
    return conversations.find(c => c.id === convId) ?? null;
  };

  const getUnreadCount = (userId: string): number =>
    conversations.reduce((count, conv) => count + conv.messages.filter(m => m.receiverId === userId && !m.read).length, 0);

  const markConversationRead = (conversationId: string, userId: string) => {
    setConversations(prev =>
      prev.map(c => c.id === conversationId
        ? { ...c, messages: c.messages.map(m => m.receiverId === userId ? { ...m, read: true } : m) }
        : c
      )
    );
  };

  // ─── Instructor ───────────────────────────────────────────────────────────────

  const createInstructorCourse = (course: Omit<InstructorCourse, 'id' | 'createdAt' | 'revenue' | 'enrollmentCount'>) => {
    setInstructorCourses(prev => [...prev, {
      ...course, id: `inst_course_${Date.now()}`, createdAt: new Date(), revenue: 0, enrollmentCount: 0,
    }]);
  };

  const updateInstructorCourse = (courseId: string, updates: Partial<InstructorCourse>) => {
    setInstructorCourses(prev => prev.map(c => c.id === courseId ? { ...c, ...updates } : c));
  };

  // ─── Coupons ──────────────────────────────────────────────────────────────────

  const applyCoupon = (code: string): boolean => {
    const coupon = allCoupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      pushNotification({
        type: 'coupon',
        title: 'Coupon applied!',
        body: `${coupon.code} — ${coupon.description}`,
      });
      return true;
    }
    return false;
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const getDiscountedTotal = (total: number): number =>
    appliedCoupon ? total * (1 - appliedCoupon.discount / 100) : total;

  // ─── Notification actions ─────────────────────────────────────────────────────

  const markNotificationRead = (id: string) =>
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  const markAllNotificationsRead = () =>
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  const getUnreadNotificationCount = (): number =>
    notifications.filter(n => !n.read).length;

  // ─── Context value ────────────────────────────────────────────────────────────

  return (
    <AppContext.Provider value={{
      enrolledCourses, cart, wishlist, lessonProgress, quizResults,
      conversations, reviews, orders, certificates, instructorCourses,
      appliedCoupon, notifications,
      enrollInCourse, addToCart, removeFromCart, addToWishlist, removeFromWishlist,
      isEnrolled, isInCart, isInWishlist,
      markLessonComplete, isLessonComplete, getCourseProgress, getLastLesson, getTotalWatchMinutes,
      saveQuizResult, getQuizResult,
      placeOrder, getCertificate,
      addReview, getCourseReviews, hasReviewed,
      sendMessage, getConversation, getUnreadCount, markConversationRead,
      createInstructorCourse, updateInstructorCourse,
      applyCoupon, removeCoupon, getDiscountedTotal,
      markNotificationRead, markAllNotificationsRead, getUnreadNotificationCount,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
