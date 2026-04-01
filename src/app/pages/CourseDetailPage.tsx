import { useParams, useNavigate } from 'react-router';
import { coursesData } from '../data/courses';
import { Button } from '../components/ui/button';
import { Star, Clock, Users, BookOpen, Award, CheckCircle, Heart, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { enrollInCourse, addToCart, addToWishlist, isEnrolled, isInCart, isInWishlist } = useApp();
  
  const course = coursesData.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <p className="text-gray-600 mb-6">The course you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/courses')}>Browse All Courses</Button>
        </div>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const inCart = isInCart(course.id);
  const inWishlist = isInWishlist(course.id);

  const handleEnroll = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to enroll in courses');
      return;
    }
    enrollInCourse(course);
    toast.success('Enrolled successfully');
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add courses to cart');
      return;
    }
    addToCart(course);
    toast.success('Added to cart');
  };

  const handleAddToWishlist = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add courses to wishlist');
      return;
    }
    addToWishlist(course);
    toast.success('Added to wishlist');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <Badge className="mb-4">{course.category}</Badge>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-gray-300 mb-6">{course.description}</p>
              
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-gray-400">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{course.level}</span>
                </div>
              </div>

              <p className="text-gray-300">Created by <span className="text-white font-semibold">{course.instructor}</span></p>
            </div>

            {/* Course Card */}
            <div className="md:sticky md:top-20 h-fit">
              <Card className="overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="text-3xl font-bold text-blue-600 mb-4">{course.price}</div>
                  
                  {enrolled ? (
                    <Button className="w-full mb-3 bg-green-600 hover:bg-green-700">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Enrolled
                    </Button>
                  ) : (
                    <>
                      <Button onClick={handleEnroll} className="w-full mb-3 bg-blue-600 hover:bg-blue-700">
                        Enroll Now
                      </Button>
                      <Button 
                        onClick={handleAddToCart} 
                        variant="outline" 
                        className="w-full mb-3"
                        disabled={inCart}
                      >
                        {inCart ? 'In Cart' : 'Add to Cart'}
                      </Button>
                    </>
                  )}
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleAddToWishlist}
                      variant="outline" 
                      size="icon"
                      className="flex-1"
                      disabled={inWishlist}
                    >
                      <Heart className={`w-5 h-5 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    <Button variant="outline" size="icon" className="flex-1">
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* What You'll Learn */}
            {course.learningOutcomes && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What you'll learn</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {course.learningOutcomes.map((outcome, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{outcome}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Course Curriculum */}
            {course.curriculum && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Curriculum</h2>
                <Accordion type="single" collapsible className="w-full">
                  {course.curriculum.map((section, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        <div>
                          <div className="font-semibold">{section.title}</div>
                          <div className="text-sm text-gray-600">{section.lessons.length} lessons</div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 ml-4">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <li key={lessonIndex} className="flex items-center gap-2 text-gray-700">
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            )}

            {/* Requirements */}
            {course.requirements && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {course.requirements.map((req, index) => (
                    <li key={index} className="flex gap-3">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Instructor */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructor</h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{course.instructor}</h3>
                  <p className="text-gray-600">Professional Instructor</p>
                </div>
              </div>
              <div className="flex gap-6 text-sm">
                <div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span className="font-semibold">{course.rating} rating</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span className="font-semibold">{course.students.toLocaleString()} students</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    <span className="font-semibold">Expert</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
