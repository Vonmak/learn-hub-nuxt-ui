import { BrowserRouter, Routes, Route } from 'react-router';
import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthDialog } from './components/AuthDialog';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { MyLearningPage } from './pages/MyLearningPage';
import { CartPage } from './pages/CartPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProfilePage } from './pages/ProfilePage';
import { InstructorSignupPage } from './pages/InstructorSignupPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Toaster } from './components/ui/sonner';
import { PageTransition } from './components/ui/PageTransition';

function App() {
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <div className="min-h-screen bg-white flex flex-col">
            <Navbar onOpenAuth={() => setAuthDialogOpen(true)} />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
                <Route path="/courses" element={<PageTransition><CoursesPage /></PageTransition>} />
                <Route path="/course/:id" element={<PageTransition><CourseDetailPage /></PageTransition>} />
                <Route path="/my-learning" element={<PageTransition><MyLearningPage /></PageTransition>} />
                <Route path="/cart" element={<PageTransition><CartPage /></PageTransition>} />
                <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
                <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
                <Route path="/profile" element={<PageTransition><ProfilePage /></PageTransition>} />
                <Route path="/instructor-signup" element={<PageTransition><InstructorSignupPage /></PageTransition>} />
                <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
              </Routes>
            </main>
            <Footer />
            <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
            <Toaster position="bottom-right" />
          </div>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
