import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { coursesData } from '../data/courses';
import { Button } from '../components/ui/button';
import { Star, Clock, Users, BookOpen, Award, CheckCircle, Heart, Share2, Play, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';

function StarRating({ value, onChange, readonly = false }: { value: number; onChange?: (v: number) => void; readonly?: boolean }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(n)}
          onMouseEnter={() => !readonly && setHovered(n)}
          onMouseLeave={() => !readonly && setHovered(0)}
          className={readonly ? 'cursor-default' : 'cursor-pointer'}
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              n <= (hovered || value) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const {
    enrollInCourse, addToCart, addToWishlist, removeFromWishlist,
    isEnrolled, isInCart, isInWishlist, getCourseProgress, isLessonComplete,
    addReview, getCourseReviews, hasReviewed,
  } = useApp();

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const course = coursesData.find(c => c.id === id);
  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <Button onClick={() => navigate('/courses')}>Browse All Courses</Button>
        </div>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const inCart = isInCart(course.id);
  const inWishlist = isInWishlist(course.id);
  const totalLessons = course.curriculum?.reduce((s, sec) => s + sec.lessons.length, 0) ?? 0;
  const progress = enrolled ? getCourseProgress(course.id, totalLessons) : 0;
  const firstLesson = course.curriculum?.[0]?.lessons?.[0];
  const userReviews = getCourseReviews(course.id);
  const alreadyReviewed = user ? hasReviewed(course.id, user.id) : false;

  // Compute displayed rating: blend seed rating with user reviews
  const allRatings = userReviews.map(r => r.rating);
  const displayRating = allRatings.length
    ? ((course.rating * 10 + allRatings.reduce((a, b) => a + b, 0)) / (10 + allRatings.length)).toFixed(1)
    : course.rating.toFixed(1);
  const displayStudents = course.students + userReviews.length;

  const handleEnroll = () => {
    if (!isAuthenticated) { toast.error('Please sign in to enroll'); return; }
    enrollInCourse(course);
    toast.success('Enrolled! Go to "My Learning" to start watching.');
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) { toast.error('Please sign in to add to cart'); return; }
    addToCart(course);
    toast.success('Added to cart');
  };

  const handleToggleWishlist = () => {
    if (!isAuthenticated) { toast.error('Please sign in to use wishlist'); return; }
    if (inWishlist) { removeFromWishlist(course.id); toast.success('Removed from wishlist'); }
    else { addToWishlist(course); toast.success('Added to wishlist'); }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error('Please sign in to leave a review'); return; }
    if (!enrolled) { toast.error('Enroll in this course to leave a review'); return; }
    if (!reviewComment.trim()) { toast.error('Please write a comment'); return; }
    addReview(course.id, user.id, user.name, reviewRating, reviewComment.trim());
    setReviewComment('');
    setReviewRating(5);
    toast.success('Review submitted!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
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
                  <span className="font-semibold">{displayRating}</span>
                  <span className="text-gray-400">({displayStudents.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-2"><Clock className="w-5 h-5" /><span>{course.duration}</span></div>
                <div className="flex items-center gap-2"><BookOpen className="w-5 h-5" /><span>{course.level}</span></div>
                {totalLessons > 0 && <div className="flex items-center gap-2"><Play className="w-5 h-5" /><span>{totalLessons} lessons</span></div>}
              </div>
              <p className="text-gray-300">Created by <span className="text-white font-semibold">{course.instructor}</span></p>
              {enrolled && (
                <div className="mt-6">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Your progress</span>
                    <span className="text-white font-medium">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2 bg-gray-700" />
                </div>
              )}
            </div>

            {/* Sticky Card */}
            <div className="md:sticky md:top-20 h-fit">
              <Card className="overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="text-3xl font-bold text-blue-600 mb-4">{course.price}</div>
                  {enrolled ? (
                    <>
                      <div className="flex items-center gap-2 mb-3 text-green-600 text-sm font-medium">
                        <CheckCircle className="w-4 h-4" /> Enrolled
                      </div>
                      {firstLesson && (
                        <Link to={`/course/${course.id}/lesson/${firstLesson.id}`}>
                          <Button className="w-full mb-3 bg-blue-600 hover:bg-blue-700">
                            <Play className="w-4 h-4 mr-2" />
                            {progress > 0 ? 'Continue Learning' : 'Start Learning'}
                          </Button>
                        </Link>
                      )}
                    </>
                  ) : (
                    <>
                      <Button onClick={handleEnroll} className="w-full mb-3 bg-blue-600 hover:bg-blue-700">Enroll Now</Button>
                      <Button onClick={handleAddToCart} variant="outline" className="w-full mb-3" disabled={inCart}>
                        {inCart ? 'In Cart' : 'Add to Cart'}
                      </Button>
                    </>
                  )}
                  <div className="flex gap-2">
                    <Button onClick={handleToggleWishlist} variant="outline" size="icon" className="flex-1">
                      <Heart className={`w-5 h-5 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    <Button variant="outline" size="icon" className="flex-1"><Share2 className="w-5 h-5" /></Button>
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
                  {course.learningOutcomes.map((o, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{o}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Curriculum */}
            {course.curriculum && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Course Curriculum</h2>
                <p className="text-gray-500 text-sm mb-4">{totalLessons} lessons</p>
                <Accordion type="single" collapsible>
                  {course.curriculum.map((section, idx) => (
                    <AccordionItem key={section.id} value={`s${idx}`}>
                      <AccordionTrigger className="text-left">
                        <div>
                          <div className="font-semibold">{section.title}</div>
                          <div className="text-sm text-gray-500">{section.lessons.length} lessons{section.quiz ? ' · 1 quiz' : ''}</div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2">
                          {section.lessons.map(lesson => {
                            const done = enrolled && isLessonComplete(course.id, lesson.id);
                            return (
                              <li key={lesson.id} className="flex items-center gap-3 py-1">
                                {done ? <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                  : lesson.isFree ? <Play className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                  : enrolled ? <Play className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                  : <Lock className="w-4 h-4 text-gray-300 flex-shrink-0" />}
                                <span className="flex-1 text-gray-700 text-sm">{lesson.title}</span>
                                <span className="text-xs text-gray-400">{lesson.duration}</span>
                                {lesson.isFree && !enrolled && (
                                  <Badge variant="outline" className="text-xs text-green-600 border-green-200">Free</Badge>
                                )}
                              </li>
                            );
                          })}
                          {section.quiz && (
                            <li className="flex items-center gap-3 py-1 text-orange-600">
                              <CheckCircle className="w-4 h-4 flex-shrink-0" />
                              <span className="text-sm font-medium">{section.quiz.title}</span>
                              <Badge variant="outline" className="text-xs text-orange-600 border-orange-200">Quiz</Badge>
                            </li>
                          )}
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
                  {course.requirements.map((req, i) => (
                    <li key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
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
                <div className="flex items-center gap-1"><Star className="w-4 h-4" /><span className="font-semibold">{displayRating} rating</span></div>
                <div className="flex items-center gap-1"><Users className="w-4 h-4" /><span className="font-semibold">{displayStudents.toLocaleString()} students</span></div>
                <div className="flex items-center gap-1"><Award className="w-4 h-4" /><span className="font-semibold">Expert</span></div>
              </div>
            </Card>

            {/* Reviews */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Student Reviews</h2>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xl font-bold">{displayRating}</span>
                  <span className="text-gray-500 text-sm">({displayStudents.toLocaleString()})</span>
                </div>
              </div>

              {/* Write a review */}
              {enrolled && !alreadyReviewed && (
                <>
                  <form onSubmit={handleSubmitReview} className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <h3 className="font-semibold text-gray-900 mb-3">Leave a Review</h3>
                    <div className="mb-3">
                      <p className="text-sm text-gray-600 mb-2">Your rating</p>
                      <StarRating value={reviewRating} onChange={setReviewRating} />
                    </div>
                    <textarea
                      value={reviewComment}
                      onChange={e => setReviewComment(e.target.value)}
                      placeholder="Share your experience with this course..."
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                    />
                    <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700">Submit Review</Button>
                  </form>
                  <Separator className="mb-6" />
                </>
              )}

              {alreadyReviewed && (
                <div className="mb-4 p-3 bg-green-50 border border-green-100 rounded-lg text-sm text-green-700 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> You've already reviewed this course.
                </div>
              )}

              {/* Review list */}
              {userReviews.length === 0 ? (
                <p className="text-gray-500 text-sm">No reviews yet. {enrolled ? 'Be the first to leave one!' : 'Enroll to leave a review.'}</p>
              ) : (
                <div className="space-y-4">
                  {userReviews.map(review => (
                    <div key={review.id} className="flex gap-4">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                        {review.userName.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-gray-900">{review.userName}</span>
                          <span className="text-xs text-gray-400">{new Date(review.date).toLocaleDateString()}</span>
                        </div>
                        <StarRating value={review.rating} readonly />
                        <p className="text-gray-700 text-sm mt-2">{review.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}
