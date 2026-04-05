import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { coursesData } from '../data/courses';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Label } from '../components/ui/label';
import {
  BookOpen, Users, DollarSign, TrendingUp, Plus, Edit, Eye, Trash2, Star, BarChart2
} from 'lucide-react';
import { toast } from 'sonner';
import { InstructorCourse } from '../context/AppContext';

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-600',
  pending: 'bg-yellow-100 text-yellow-700',
  published: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

function StatCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        </div>
        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">{icon}</div>
      </div>
    </Card>
  );
}

interface CourseFormData {
  title: string;
  description: string;
  category: string;
  level: string;
  price: string;
  image: string;
}

const EMPTY_FORM: CourseFormData = {
  title: '',
  description: '',
  category: 'Programming',
  level: 'Beginner',
  price: '',
  image: '',
};

export function InstructorDashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const { instructorCourses, createInstructorCourse, updateInstructorCourse } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState<CourseFormData>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);

  if (!isAuthenticated || (user?.role !== 'instructor' && user?.role !== 'admin')) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Instructor Access Required</h1>
          <p className="text-gray-600 mb-4">You need an instructor account to access this page.</p>
          <Button onClick={() => navigate('/instructor-signup')} className="bg-blue-600 hover:bg-blue-700">
            Become an Instructor
          </Button>
        </div>
      </div>
    );
  }

  // Combine instructor's created courses with their published courses from coursesData
  const myCourses = instructorCourses;
  const totalStudents = myCourses.reduce((sum, c) => sum + c.enrollmentCount, 0);
  const totalRevenue = myCourses.reduce((sum, c) => sum + c.revenue, 0);
  const publishedCount = myCourses.filter(c => c.status === 'published').length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.price) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (editingId) {
      updateInstructorCourse(editingId, {
        title: form.title,
        description: form.description,
        category: form.category,
        level: form.level,
        price: `$${form.price}`,
        image: form.image || 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=400',
      });
      toast.success('Course updated successfully');
      setEditingId(null);
    } else {
      createInstructorCourse({
        title: form.title,
        description: form.description,
        category: form.category,
        level: form.level,
        price: `$${form.price}`,
        image: form.image || 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=400',
        instructor: user?.name ?? 'Instructor',
        instructorId: user?.id ?? '',
        rating: 0,
        students: 0,
        duration: '0 hours',
        status: 'draft',
        curriculum: [],
        learningOutcomes: [],
        requirements: [],
      });
      toast.success('Course created as draft! Submit for review when ready.');
    }
    setForm(EMPTY_FORM);
  };

  const handleEdit = (course: InstructorCourse) => {
    setEditingId(course.id);
    setForm({
      title: course.title,
      description: course.description ?? '',
      category: course.category,
      level: course.level,
      price: course.price.replace('$', ''),
      image: course.image,
    });
  };

  const handleSubmitForReview = (courseId: string) => {
    updateInstructorCourse(courseId, { status: 'pending' });
    toast.success('Course submitted for review!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Instructor Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
          </div>
          <Badge className="bg-blue-100 text-blue-700 px-3 py-1">Instructor</Badge>
        </div>

        <Tabs defaultValue="overview">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses ({myCourses.length})</TabsTrigger>
            <TabsTrigger value="create">{editingId ? 'Edit Course' : 'Create Course'}</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={<BookOpen className="w-5 h-5" />} label="Total Courses" value={String(myCourses.length)} sub={`${publishedCount} published`} />
              <StatCard icon={<Users className="w-5 h-5" />} label="Total Students" value={totalStudents.toLocaleString()} />
              <StatCard icon={<DollarSign className="w-5 h-5" />} label="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} />
              <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Avg. Rating" value={myCourses.length ? '—' : '—'} sub="No ratings yet" />
            </div>

            {myCourses.length === 0 ? (
              <Card className="p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-700 mb-2">No courses yet</h2>
                <p className="text-gray-500 mb-4">Create your first course to start teaching on LearnHub.</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myCourses.map(course => (
                  <Card key={course.id} className="overflow-hidden">
                    <img src={course.image} alt={course.title} className="w-full h-36 object-cover" />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-sm leading-snug">{course.title}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${STATUS_COLORS[course.status ?? 'draft']}`}>
                          {course.status ?? 'draft'}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span><Users className="w-3 h-3 inline mr-0.5" />{course.enrollmentCount}</span>
                        <span><DollarSign className="w-3 h-3 inline mr-0.5" />{course.revenue}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* My Courses */}
          <TabsContent value="courses">
            <div className="space-y-3">
              {myCourses.length === 0 ? (
                <Card className="p-8 text-center text-gray-500">No courses created yet.</Card>
              ) : myCourses.map(course => (
                <Card key={course.id} className="p-4">
                  <div className="flex items-center gap-4">
                    <img src={course.image} alt={course.title} className="w-20 h-14 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">{course.title}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${STATUS_COLORS[course.status ?? 'draft']}`}>
                          {course.status ?? 'draft'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{course.category}</span>
                        <span>{course.level}</span>
                        <span className="font-medium text-blue-600">{course.price}</span>
                        <span><Users className="w-3 h-3 inline mr-0.5" />{course.enrollmentCount} students</span>
                        {course.rating > 0 && <span><Star className="w-3 h-3 inline mr-0.5" />{course.rating}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {course.status === 'draft' && (
                        <Button size="sm" variant="outline" onClick={() => handleSubmitForReview(course.id)}>
                          Submit for Review
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" onClick={() => handleEdit(course)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => navigate(`/course/${course.id}`)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Create / Edit Course */}
          <TabsContent value="create">
            <Card className="max-w-2xl mx-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">{editingId ? 'Edit Course' : 'Create New Course'}</h2>
                {editingId && (
                  <Button variant="ghost" size="sm" onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}>
                    Cancel Edit
                  </Button>
                )}
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">Course Title *</Label>
                  <Input
                    id="title"
                    value={form.title}
                    onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                    placeholder="e.g. Complete Python Bootcamp"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description *</Label>
                  <textarea
                    id="description"
                    value={form.description}
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    placeholder="Describe what students will learn..."
                    rows={4}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      value={form.category}
                      onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {['Programming', 'Mathematics', 'Business', 'Design', 'Science', 'Languages', 'Music', 'Test Prep'].map(cat => (
                        <option key={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="level">Level</Label>
                    <select
                      id="level"
                      value={form.level}
                      onChange={e => setForm(f => ({ ...f, level: e.target.value }))}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {['Beginner', 'Intermediate', 'Advanced', 'All Levels'].map(lvl => (
                        <option key={lvl}>{lvl}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Price (USD) *</Label>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                      <Input
                        id="price"
                        value={form.price}
                        onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                        placeholder="49"
                        className="pl-7"
                        type="number"
                        min="0"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="image">Thumbnail URL</Label>
                    <Input
                      id="image"
                      value={form.image}
                      onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
                      placeholder="https://..."
                      className="mt-1"
                    />
                  </div>
                </div>
                <div className="pt-2 flex gap-3">
                  <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    {editingId ? 'Save Changes' : 'Create Course'}
                  </Button>
                </div>
              </form>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-blue-600" /> Enrollment Overview
                </h3>
                {myCourses.length === 0 ? (
                  <p className="text-gray-500 text-sm">No course data yet.</p>
                ) : (
                  <div className="space-y-3">
                    {myCourses.map(course => (
                      <div key={course.id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-700 truncate max-w-[60%]">{course.title}</span>
                          <span className="font-medium">{course.enrollmentCount} students</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${Math.min(100, (course.enrollmentCount / (Math.max(...myCourses.map(c => c.enrollmentCount)) || 1)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" /> Revenue Breakdown
                </h3>
                {myCourses.length === 0 ? (
                  <p className="text-gray-500 text-sm">No revenue data yet.</p>
                ) : (
                  <div className="space-y-3">
                    {myCourses.map(course => (
                      <div key={course.id} className="flex justify-between items-center">
                        <span className="text-sm text-gray-700 truncate max-w-[70%]">{course.title}</span>
                        <span className="font-semibold text-green-600">${course.revenue}</span>
                      </div>
                    ))}
                    <div className="pt-3 border-t flex justify-between font-bold">
                      <span>Total</span>
                      <span className="text-green-600">${totalRevenue.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
