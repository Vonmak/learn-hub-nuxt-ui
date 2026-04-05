import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { coursesData } from '../data/courses';
import { CertificateModal } from '../components/CertificateModal';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import {
  User, Mail, Shield, BookOpen, Clock, Heart, Award, Receipt, Star,
  Download, Play, Github
} from 'lucide-react';
import { Link, Navigate } from 'react-router';

function formatWatchTime(minutes: number): string {
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth();
  const {
    enrolledCourses, wishlist, certificates, orders, getCourseProgress,
    lessonProgress, getCertificate, getTotalWatchMinutes
  } = useApp();
  const [certToShow, setCertToShow] = useState<typeof certificates[number] | null>(null);

  if (!isAuthenticated || !user) return <Navigate to="/" />;

  const totalWatchMinutes = getTotalWatchMinutes();
  const completedCourses = enrolledCourses.filter(c => {
    const full = coursesData.find(cd => cd.id === c.id);
    const total = full?.curriculum?.reduce((s, sec) => s + sec.lessons.length, 0) ?? 0;
    return total > 0 && getCourseProgress(c.id, total) === 100;
  });

  const PROVIDER_ICON: Record<string, React.ReactNode> = {
    google: <span className="text-xs font-bold text-red-500">G</span>,
    github: <Github className="w-3 h-3" />,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <Card className="p-6 md:col-span-1 h-fit">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mb-4">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-gray-500 capitalize">{user.role}</p>
                {user.provider && user.provider !== 'email' && (
                  <Badge variant="outline" className="text-xs flex items-center gap-1">
                    {PROVIDER_ICON[user.provider]} {user.provider}
                  </Badge>
                )}
              </div>
            </div>
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Shield className="w-5 h-5 text-gray-400" />
                <span className="capitalize text-sm">{user.role} account</span>
              </div>
            </div>
            <Button onClick={logout} variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
              Sign Out
            </Button>
          </Card>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: <BookOpen className="w-5 h-5 text-blue-600" />, bg: 'bg-blue-100', value: enrolledCourses.length, label: 'Enrolled' },
                { icon: <Award className="w-5 h-5 text-green-600" />, bg: 'bg-green-100', value: certificates.length, label: 'Certificates' },
                { icon: <Clock className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-100', value: formatWatchTime(totalWatchMinutes), label: 'Watch Time' },
                { icon: <Heart className="w-5 h-5 text-rose-600" />, bg: 'bg-rose-100', value: wishlist.length, label: 'Wishlist' },
              ].map(({ icon, bg, value, label }) => (
                <Card key={label} className="p-4 text-center hover:-translate-y-1 transition-transform">
                  <div className={`w-10 h-10 mx-auto ${bg} rounded-lg flex items-center justify-center mb-2`}>{icon}</div>
                  <div className="text-2xl font-bold">{value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">{label}</div>
                </Card>
              ))}
            </div>

            {/* Tabs */}
            <Tabs defaultValue="courses">
              <TabsList>
                <TabsTrigger value="courses">My Courses</TabsTrigger>
                <TabsTrigger value="certificates">
                  Certificates
                  {certificates.length > 0 && <Badge className="ml-1.5 bg-green-600 text-white text-xs px-1.5">{certificates.length}</Badge>}
                </TabsTrigger>
                <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
                <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
              </TabsList>

              {/* My Courses */}
              <TabsContent value="courses">
                <Card className="p-6">
                  {enrolledCourses.length > 0 ? (
                    <div className="space-y-4">
                      {enrolledCourses.map((course) => {
                        const full = coursesData.find(c => c.id === course.id);
                        const total = full?.curriculum?.reduce((s, sec) => s + sec.lessons.length, 0) ?? 0;
                        const progress = getCourseProgress(course.id, total);
                        const firstLesson = full?.curriculum?.[0]?.lessons?.[0];
                        const cert = getCertificate(course.id);
                        return (
                          <div key={course.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50">
                            <img src={course.image} alt={course.title} className="w-16 h-12 object-cover rounded flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <Link to={`/course/${course.id}`} className="font-medium text-gray-900 hover:text-blue-600 line-clamp-1">{course.title}</Link>
                                {progress === 100 && <Badge className="bg-green-100 text-green-700 text-xs flex-shrink-0">Completed</Badge>}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <Progress value={progress} className="h-1.5 flex-1" />
                                <span className="text-xs text-gray-500 flex-shrink-0">{progress}%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              {cert && (
                                <Button size="sm" variant="ghost" onClick={() => setCertToShow(cert)} title="View Certificate">
                                  <Award className="w-4 h-4 text-yellow-500" />
                                </Button>
                              )}
                              {firstLesson && (
                                <Link to={`/course/${course.id}/lesson/${firstLesson.id}`}>
                                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                    <Play className="w-3.5 h-3.5 mr-1" />
                                    {progress > 0 ? 'Continue' : 'Start'}
                                  </Button>
                                </Link>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500 mb-4">No courses enrolled yet.</p>
                      <Link to="/courses"><Button>Explore Courses</Button></Link>
                    </div>
                  )}
                </Card>
              </TabsContent>

              {/* Certificates */}
              <TabsContent value="certificates">
                <Card className="p-6">
                  {certificates.length > 0 ? (
                    <div className="space-y-3">
                      {certificates.map(cert => (
                        <div key={cert.id} className="flex items-center gap-4 p-4 rounded-lg border border-yellow-100 bg-yellow-50 hover:bg-yellow-100 transition-colors">
                          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <Award className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 line-clamp-1">{cert.courseTitle}</p>
                            <p className="text-sm text-gray-500">By {cert.instructor} · {new Date(cert.issuedAt).toLocaleDateString()}</p>
                          </div>
                          <Button size="sm" onClick={() => setCertToShow(cert)} className="flex-shrink-0">
                            <Download className="w-4 h-4 mr-1.5" /> View
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10">
                      <Award className="w-14 h-14 text-gray-300 mx-auto mb-3" />
                      <p className="font-medium text-gray-600 mb-1">No certificates yet</p>
                      <p className="text-sm text-gray-400">Complete 100% of a course to earn your certificate.</p>
                    </div>
                  )}
                </Card>
              </TabsContent>

              {/* Orders */}
              <TabsContent value="orders">
                <Card className="p-6">
                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map(order => (
                        <div key={order.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Receipt className="w-4 h-4 text-gray-500" />
                              <span className="font-medium text-sm">#{order.receiptId}</span>
                              <Badge className="bg-green-100 text-green-700 text-xs">Paid</Badge>
                            </div>
                            <div className="text-right">
                              <span className="font-bold text-blue-600">${order.total.toFixed(2)}</span>
                              {order.discountAmount > 0 && (
                                <p className="text-xs text-green-600">Saved ${order.discountAmount.toFixed(2)}</p>
                              )}
                            </div>
                          </div>
                          <div className="space-y-1">
                            {order.courses.map(c => (
                              <div key={c.id} className="flex justify-between text-sm text-gray-600">
                                <Link to={`/course/${c.id}`} className="hover:text-blue-600 truncate max-w-[75%]">{c.title}</Link>
                                <span>{c.price}</span>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-gray-400 mt-2">{new Date(order.date).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10">
                      <Receipt className="w-14 h-14 text-gray-300 mx-auto mb-3" />
                      <p className="font-medium text-gray-600">No orders yet</p>
                      <p className="text-sm text-gray-400">Your purchase history will appear here.</p>
                    </div>
                  )}
                </Card>
              </TabsContent>

              {/* Wishlist */}
              <TabsContent value="wishlist">
                <Card className="p-6">
                  {wishlist.length > 0 ? (
                    <div className="space-y-3">
                      {wishlist.map((course) => (
                        <Link key={course.id} to={`/course/${course.id}`} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <img src={course.image} alt={course.title} className="w-16 h-12 object-cover rounded" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 line-clamp-1">{course.title}</h4>
                            <div className="flex items-center gap-2 mt-0.5">
                              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm text-gray-600">{course.rating}</span>
                              <span className="font-semibold text-blue-600 ml-auto">{course.price}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">Your wishlist is empty.</div>
                  )}
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={certToShow}
        userName={user.name}
        open={!!certToShow}
        onOpenChange={open => !open && setCertToShow(null)}
      />
    </div>
  );
}
