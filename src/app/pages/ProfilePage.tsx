import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { User, Mail, Shield, BookOpen, Clock, Heart, Award } from 'lucide-react';
import { Link, Navigate } from 'react-router';

export function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth();
  const { enrolledCourses, wishlist } = useApp();

  if (!isAuthenticated || !user) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* User Info Card */}
          <Card className="p-6 md:col-span-1 h-fit">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mb-4">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 capitalize">{user.role}</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-gray-400" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Shield className="w-5 h-5 text-gray-400" />
                <span className="capitalize">{user.role} Account</span>
              </div>
            </div>

            <Button onClick={logout} variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
              Sign Out
            </Button>
          </Card>

          {/* Activity Summary & Tabs */}
          <div className="md:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="p-4 text-center hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 mx-auto bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold">{enrolledCourses.length}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Enrolled</div>
              </Card>
              <Card className="p-4 text-center hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 mx-auto bg-green-100 rounded-lg flex items-center justify-center mb-2">
                  <Award className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-2xl font-bold">0</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Certificates</div>
              </Card>
              <Card className="p-4 text-center hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 mx-auto bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold">0h</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Watch Time</div>
              </Card>
              <Card className="p-4 text-center hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 mx-auto bg-rose-100 rounded-lg flex items-center justify-center mb-2">
                  <Heart className="w-5 h-5 text-rose-600" />
                </div>
                <div className="text-2xl font-bold">{wishlist.length}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Wishlist</div>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Recent Enrollments</h3>
              {enrolledCourses.length > 0 ? (
                <div className="space-y-4">
                  {enrolledCourses.slice(0, 3).map((course) => (
                    <Link key={course.id} to={`/course/${course.id}`} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <img src={course.image} alt={course.title} className="w-16 h-12 object-cover rounded" />
                      <div>
                        <h4 className="font-medium text-gray-900 line-clamp-1">{course.title}</h4>
                        <p className="text-sm text-gray-500">Instructor: {course.instructor}</p>
                      </div>
                    </Link>
                  ))}
                  {enrolledCourses.length > 3 && (
                     <Link to="/my-learning" className="block text-center text-sm text-blue-600 hover:text-blue-700 font-medium pt-2">
                      View all enrolled courses
                     </Link>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
                  <Link to="/courses">
                    <Button>Explore Courses</Button>
                  </Link>
                </div>
              )}
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">My Wishlist</h3>
              {wishlist.length > 0 ? (
                <div className="space-y-4">
                  {wishlist.slice(0, 3).map((course) => (
                    <Link key={course.id} to={`/course/${course.id}`} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <img src={course.image} alt={course.title} className="w-16 h-12 object-cover rounded" />
                      <div>
                        <h4 className="font-medium text-gray-900 line-clamp-1">{course.title}</h4>
                        <p className="text-sm text-gray-500">{course.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500">
                  Your wishlist is empty.
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
