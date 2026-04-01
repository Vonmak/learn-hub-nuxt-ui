import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/CourseCard';
import { BookOpen } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '../components/ui/button';

export function MyLearningPage() {
  const { enrolledCourses } = useApp();

  if (enrolledCourses.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <BookOpen className="w-20 h-20 text-gray-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">No Courses Yet</h1>
          <p className="text-gray-600 mb-6">
            You haven't enrolled in any courses. Start learning today!
          </p>
          <Link to="/courses">
            <Button className="bg-blue-600 hover:bg-blue-700">Browse Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">My Learning</h1>
        <p className="text-lg text-gray-600 mb-8">
          Continue where you left off ({enrolledCourses.length} courses)
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {enrolledCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
}
