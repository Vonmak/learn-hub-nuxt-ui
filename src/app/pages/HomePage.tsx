import { Hero } from '../components/Hero';
import { CategoryCard } from '../components/CategoryCard';
import { CourseCard } from '../components/CourseCard';
import { 
  Code2, 
  Calculator, 
  Briefcase, 
  Palette, 
  Microscope, 
  Languages, 
  Music, 
  GraduationCap,
  TrendingUp,
  Award,
  Target
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router';
import { coursesData } from '../data/courses';
import { motion } from 'motion/react';

export function HomePage() {
  const categories = [
    { id: 'Programming', icon: Code2, title: 'Programming & IT', courseCount: 850, color: 'bg-blue-500' },
    { id: 'Mathematics', icon: Calculator, title: 'Mathematics', courseCount: 420, color: 'bg-purple-500' },
    { id: 'Business', icon: Briefcase, title: 'Business & MBA', courseCount: 650, color: 'bg-green-500' },
    { id: 'Design', icon: Palette, title: 'Design & Arts', courseCount: 380, color: 'bg-pink-500' },
    { id: 'Science', icon: Microscope, title: 'Science', courseCount: 520, color: 'bg-cyan-500' },
    { id: 'Languages', icon: Languages, title: 'Languages', courseCount: 290, color: 'bg-orange-500' },
    { id: 'Music', icon: Music, title: 'Music', courseCount: 180, color: 'bg-red-500' },
    { id: 'Test Prep', icon: GraduationCap, title: 'Test Prep', courseCount: 340, color: 'bg-indigo-500' },
  ];

  return (
    <>
      <Hero />

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Explore By Category
            </h2>
            <p className="text-lg text-gray-600">
              Discover courses across all educational levels and subjects
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((category, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <CategoryCard
                  icon={category.icon}
                  title={category.title}
                  courseCount={category.courseCount}
                  color={category.color}
                  categoryId={category.id}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                Featured Courses
              </h2>
              <p className="text-lg text-gray-600">
                Most popular courses chosen by our learners
              </p>
            </div>
            <Link to="/courses">
              <Button variant="outline" className="hidden md:inline-flex">
                View All Courses
              </Button>
            </Link>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {coursesData.map((course) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <CourseCard {...course} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white"
          >
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-lg opacity-90">Success Rate</div>
              <p className="text-sm opacity-75 mt-2">Students achieve their learning goals</p>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-lg opacity-90">Certificates Issued</div>
              <p className="text-sm opacity-75 mt-2">Recognized globally by employers</p>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <Target className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg opacity-90">Learning Access</div>
              <p className="text-sm opacity-75 mt-2">Learn at your own pace, anytime</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Instructor CTA */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1631490238101-a1156ce9bb3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwaW5zdHJ1Y3RvciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzI3MDY1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Become an instructor"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Become an Instructor
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Share your knowledge with students around the world. Join our community 
                of expert instructors and make an impact.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Earn money from your expertise</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Reach students worldwide</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Flexible teaching schedule</span>
                </li>
              </ul>
              <Link to="/instructor-signup">
                <Button className="bg-purple-600 hover:bg-purple-700 px-8 py-6 h-auto text-lg">
                  Start Teaching Today
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
