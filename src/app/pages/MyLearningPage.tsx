import { useApp } from '../context/AppContext';
import { coursesData } from '../data/courses';
import { BookOpen, Play, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';

export function MyLearningPage() {
  const { enrolledCourses, getCourseProgress, getLastLesson } = useApp();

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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Learning</h1>
        <p className="text-lg text-gray-600 mb-8">
          Continue where you left off ({enrolledCourses.length} course{enrolledCourses.length !== 1 ? 's' : ''})
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map((course) => {
            const fullCourse = coursesData.find(c => c.id === course.id);
            const totalLessons = fullCourse?.curriculum?.reduce((sum, s) => sum + s.lessons.length, 0) ?? 0;
            const progress = getCourseProgress(course.id, totalLessons);
            const lastLessonId = getLastLesson(course.id);
            const firstLessonId = fullCourse?.curriculum?.[0]?.lessons?.[0]?.id;
            const resumeLessonId = lastLessonId ?? firstLessonId;
            const isCompleted = progress === 100;

            return (
              <Card key={course.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-40 object-cover"
                  />
                  {isCompleted && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-green-600 text-white">
                        <CheckCircle className="w-3 h-3 mr-1" /> Completed
                      </Badge>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{course.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{course.instructor}</p>

                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>{progress}% complete</span>
                      {totalLessons > 0 && (
                        <span>{Math.round((progress / 100) * totalLessons)}/{totalLessons} lessons</span>
                      )}
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  <div className="flex gap-2">
                    {resumeLessonId ? (
                      <Link to={`/course/${course.id}/lesson/${resumeLessonId}`} className="flex-1">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                          <Play className="w-4 h-4 mr-1.5" />
                          {progress > 0 && progress < 100 ? 'Continue' : progress === 100 ? 'Review' : 'Start Learning'}
                        </Button>
                      </Link>
                    ) : (
                      <Link to={`/course/${course.id}`} className="flex-1">
                        <Button className="w-full" variant="outline" size="sm">View Course</Button>
                      </Link>
                    )}
                    <Link to={`/course/${course.id}`}>
                      <Button variant="outline" size="sm">Details</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
