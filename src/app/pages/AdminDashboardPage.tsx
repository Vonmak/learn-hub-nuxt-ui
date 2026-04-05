import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { coursesData, mockUsers, AppUser } from '../data/courses';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Users, BookOpen, DollarSign, TrendingUp, Shield, Search,
  CheckCircle, XCircle, Eye, AlertCircle, BarChart2
} from 'lucide-react';
import { toast } from 'sonner';
import { InstructorCourse } from '../context/AppContext';

function StatCard({ icon, label, value, color = 'blue' }: { icon: React.ReactNode; label: string; value: string | number; color?: string }) {
  const bg = { blue: 'bg-blue-50 text-blue-600', green: 'bg-green-50 text-green-600', orange: 'bg-orange-50 text-orange-600', purple: 'bg-purple-50 text-purple-600' }[color] ?? 'bg-blue-50 text-blue-600';
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-2 rounded-lg ${bg}`}>{icon}</div>
      </div>
    </Card>
  );
}

export function AdminDashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const { instructorCourses, updateInstructorCourse } = useApp();
  const navigate = useNavigate();
  const [userSearch, setUserSearch] = useState('');
  const [users, setUsers] = useState<AppUser[]>(mockUsers);

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Admin Access Required</h1>
          <p className="text-gray-600 mb-4">You need an admin account to access this page.</p>
          <p className="text-sm text-gray-400">Login hint: use <code className="bg-gray-100 px-1 rounded">admin@learnhub.com</code></p>
          <Button onClick={() => navigate('/')} className="mt-4 bg-blue-600 hover:bg-blue-700">Go Home</Button>
        </div>
      </div>
    );
  }

  const totalCourses = coursesData.length + instructorCourses.length;
  const totalUsers = users.length;
  const totalRevenue = coursesData.reduce((sum, c) => {
    const price = parseFloat(c.price.replace('$', ''));
    return sum + price * c.students;
  }, 0);
  const pendingCourses = instructorCourses.filter(c => c.status === 'pending');

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleApprove = (course: InstructorCourse) => {
    updateInstructorCourse(course.id, { status: 'published' });
    toast.success(`"${course.title}" has been approved and published.`);
  };

  const handleReject = (course: InstructorCourse) => {
    updateInstructorCourse(course.id, { status: 'rejected' });
    toast.error(`"${course.title}" has been rejected.`);
  };

  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u =>
      u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
    ));
    const u = users.find(u => u.id === userId);
    toast.success(`User ${u?.name} ${u?.status === 'active' ? 'suspended' : 'reactivated'}.`);
  };

  const ROLE_COLORS: Record<string, string> = {
    student: 'bg-blue-100 text-blue-700',
    instructor: 'bg-purple-100 text-purple-700',
    admin: 'bg-red-100 text-red-700',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Platform overview and management</p>
          </div>
          <Badge className="bg-red-100 text-red-700 px-3 py-1">Admin</Badge>
        </div>

        <Tabs defaultValue="overview">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users ({totalUsers})</TabsTrigger>
            <TabsTrigger value="courses">
              Courses
              {pendingCourses.length > 0 && (
                <span className="ml-1.5 bg-orange-500 text-white text-xs rounded-full px-1.5">{pendingCourses.length}</span>
              )}
            </TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={<Users className="w-5 h-5" />} label="Total Users" value={totalUsers} color="blue" />
              <StatCard icon={<BookOpen className="w-5 h-5" />} label="Total Courses" value={totalCourses} color="purple" />
              <StatCard icon={<DollarSign className="w-5 h-5" />} label="Platform Revenue" value={`$${(totalRevenue / 1000).toFixed(0)}K`} color="green" />
              <StatCard icon={<AlertCircle className="w-5 h-5" />} label="Pending Approval" value={pendingCourses.length} color="orange" />
            </div>

            {/* Pending courses alert */}
            {pendingCourses.length > 0 && (
              <Card className="p-4 mb-6 border-orange-200 bg-orange-50">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                  <p className="text-sm text-orange-700">
                    <strong>{pendingCourses.length} course{pendingCourses.length > 1 ? 's' : ''}</strong> waiting for review.
                    Go to the <strong>Courses</strong> tab to approve or reject them.
                  </p>
                </div>
              </Card>
            )}

            {/* Platform courses summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" /> Top Courses by Enrollment
                </h3>
                <div className="space-y-3">
                  {coursesData.slice(0, 5).map(c => (
                    <div key={c.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 truncate max-w-[65%]">{c.title}</span>
                      <span className="font-medium text-blue-600">{c.students.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-600" /> User Breakdown
                </h3>
                {(['student', 'instructor', 'admin'] as const).map(role => {
                  const count = users.filter(u => u.role === role).length;
                  const pct = Math.round((count / users.length) * 100);
                  return (
                    <div key={role} className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize text-gray-700">{role}s</span>
                        <span className="font-medium">{count}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </Card>
            </div>
          </TabsContent>

          {/* Users */}
          <TabsContent value="users">
            <div className="mb-4">
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search users..."
                  value={userSearch}
                  onChange={e => setUserSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">User</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Role</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Joined</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Courses</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                              {u.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{u.name}</p>
                              <p className="text-gray-400 text-xs">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ROLE_COLORS[u.role]}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500">{u.joinDate}</td>
                        <td className="px-4 py-3 text-gray-700">{u.enrolledCourses}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {u.role !== 'admin' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => toggleUserStatus(u.id)}
                              className={u.status === 'active' ? 'text-red-600 hover:text-red-700' : 'text-green-600 hover:text-green-700'}
                            >
                              {u.status === 'active' ? 'Suspend' : 'Reactivate'}
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* Courses */}
          <TabsContent value="courses">
            {/* Pending courses */}
            {pendingCourses.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-500" /> Pending Review ({pendingCourses.length})
                </h3>
                <div className="space-y-3">
                  {pendingCourses.map(course => (
                    <Card key={course.id} className="p-4 border-orange-200">
                      <div className="flex items-center gap-4">
                        <img src={course.image} alt={course.title} className="w-16 h-12 object-cover rounded flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">{course.title}</h4>
                          <p className="text-sm text-gray-500">{course.instructor} · {course.category} · {course.level} · {course.price}</p>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <Button size="sm" variant="ghost" onClick={() => navigate(`/course/${course.id}`)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" onClick={() => handleApprove(course)} className="bg-green-600 hover:bg-green-700 text-white">
                            <CheckCircle className="w-4 h-4 mr-1" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleReject(course)} className="text-red-600 border-red-200 hover:bg-red-50">
                            <XCircle className="w-4 h-4 mr-1" /> Reject
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* All platform courses */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">All Published Courses ({coursesData.length})</h3>
              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left px-4 py-3 font-medium text-gray-600">Course</th>
                        <th className="text-left px-4 py-3 font-medium text-gray-600">Instructor</th>
                        <th className="text-left px-4 py-3 font-medium text-gray-600">Category</th>
                        <th className="text-left px-4 py-3 font-medium text-gray-600">Price</th>
                        <th className="text-left px-4 py-3 font-medium text-gray-600">Students</th>
                        <th className="text-left px-4 py-3 font-medium text-gray-600">Rating</th>
                        <th className="text-left px-4 py-3 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {coursesData.map(c => (
                        <tr key={c.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{c.title}</td>
                          <td className="px-4 py-3 text-gray-600">{c.instructor}</td>
                          <td className="px-4 py-3 text-gray-600">{c.category}</td>
                          <td className="px-4 py-3 font-medium text-blue-600">{c.price}</td>
                          <td className="px-4 py-3 text-gray-700">{c.students.toLocaleString()}</td>
                          <td className="px-4 py-3 text-yellow-600">{c.rating} ★</td>
                          <td className="px-4 py-3">
                            <Button size="sm" variant="ghost" onClick={() => navigate(`/course/${c.id}`)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-blue-600" /> Revenue by Category
                </h3>
                {['Programming', 'Business', 'Mathematics', 'Design', 'Science', 'Languages', 'Music', 'Test Prep'].map(cat => {
                  const catCourses = coursesData.filter(c => c.category === cat);
                  const rev = catCourses.reduce((sum, c) => sum + parseFloat(c.price.replace('$', '')) * c.students, 0);
                  const maxRev = 5000000;
                  return (
                    <div key={cat} className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{cat}</span>
                        <span className="font-medium">${(rev / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${Math.min(100, (rev / maxRev) * 100)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600" /> Platform Stats
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Total Enrollments', value: coursesData.reduce((s, c) => s + c.students, 0).toLocaleString() },
                    { label: 'Total Courses', value: totalCourses },
                    { label: 'Avg. Course Rating', value: (coursesData.reduce((s, c) => s + c.rating, 0) / coursesData.length).toFixed(1) + ' / 5.0' },
                    { label: 'Total Revenue', value: `$${(totalRevenue / 1000000).toFixed(2)}M` },
                    { label: 'Active Users', value: users.filter(u => u.status === 'active').length },
                    { label: 'Instructors', value: users.filter(u => u.role === 'instructor').length },
                  ].map(stat => (
                    <div key={stat.label} className="flex justify-between items-center py-2 border-b last:border-b-0">
                      <span className="text-gray-600 text-sm">{stat.label}</span>
                      <span className="font-semibold text-gray-900">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
