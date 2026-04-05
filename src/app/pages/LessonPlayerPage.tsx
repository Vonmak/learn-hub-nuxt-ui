import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { coursesData, Quiz, QuizQuestion } from '../data/courses';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { CheckCircle, ChevronLeft, ChevronRight, BookOpen, Lock, CheckSquare, Play, X } from 'lucide-react';
import { toast } from 'sonner';

function QuizModal({ quiz, courseId, sectionId, onClose }: {
  quiz: Quiz;
  courseId: string;
  sectionId: string;
  onClose: () => void;
}) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quiz.questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const { saveQuizResult } = useApp();

  const question: QuizQuestion = quiz.questions[currentQ];
  const isLast = currentQ === quiz.questions.length - 1;

  const handleAnswer = (index: number) => {
    if (submitted) return;
    setSelected(index);
    const updated = [...answers];
    updated[currentQ] = index;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (isLast) {
      const score = answers.filter((a, i) => a === quiz.questions[i].correctAnswer).length;
      saveQuizResult({ courseId, sectionId, quizId: quiz.id, score, total: quiz.questions.length });
      setSubmitted(true);
    } else {
      setCurrentQ(prev => prev + 1);
      setSelected(answers[currentQ + 1]);
    }
  };

  const score = submitted ? answers.filter((a, i) => a === quiz.questions[i].correctAnswer).length : 0;
  const pct = submitted ? Math.round((score / quiz.questions.length) * 100) : 0;

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${pct >= 70 ? 'bg-green-100' : 'bg-red-100'}`}>
            {pct >= 70 ? (
              <CheckCircle className="w-10 h-10 text-green-600" />
            ) : (
              <X className="w-10 h-10 text-red-600" />
            )}
          </div>
          <h2 className="text-2xl font-bold mb-2">{pct >= 70 ? 'Great job!' : 'Keep practicing!'}</h2>
          <p className="text-gray-600 mb-2">{quiz.title}</p>
          <div className="text-4xl font-bold mb-1 text-blue-600">{pct}%</div>
          <p className="text-gray-500 mb-6">{score} / {quiz.questions.length} correct</p>
          <Progress value={pct} className="mb-6" />
          <Button onClick={onClose} className="w-full bg-blue-600 hover:bg-blue-700">
            Continue Learning
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">{quiz.title}</h2>
          <Button variant="ghost" size="icon" onClick={onClose}><X className="w-4 h-4" /></Button>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-gray-500">Question {currentQ + 1} of {quiz.questions.length}</span>
          <Progress value={((currentQ + 1) / quiz.questions.length) * 100} className="flex-1" />
        </div>
        <p className="text-base font-semibold mb-4">{question.question}</p>
        <div className="space-y-2 mb-6">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                selected === i
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          ))}
        </div>
        <Button
          onClick={handleNext}
          disabled={selected === null}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          {isLast ? 'Submit Quiz' : 'Next Question'}
        </Button>
      </div>
    </div>
  );
}

export function LessonPlayerPage() {
  const { id, lessonId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isEnrolled, isLessonComplete, markLessonComplete, getCourseProgress, getQuizResult } = useApp();
  const [activeQuiz, setActiveQuiz] = useState<{ quiz: Quiz; sectionId: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const course = coursesData.find(c => c.id === id);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(`/course/${id}`);
    }
  }, [isAuthenticated, id, navigate]);

  if (!course || !course.curriculum) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Course not found</h1>
          <Link to="/my-learning"><Button>My Learning</Button></Link>
        </div>
      </div>
    );
  }

  if (!isEnrolled(course.id)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Not Enrolled</h1>
          <p className="text-gray-600 mb-4">You need to enroll in this course to watch lessons.</p>
          <Link to={`/course/${id}`}><Button className="bg-blue-600 hover:bg-blue-700">View Course</Button></Link>
        </div>
      </div>
    );
  }

  // Flatten all lessons
  const allLessons = course.curriculum.flatMap(s => s.lessons.map(l => ({ ...l, sectionTitle: s.title, sectionId: s.id })));
  const currentLesson = allLessons.find(l => l.id === lessonId) ?? allLessons[0];
  const currentIndex = allLessons.findIndex(l => l.id === currentLesson.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
  const totalLessons = allLessons.length;
  const progress = getCourseProgress(course.id, totalLessons);

  const currentSection = course.curriculum.find(s => s.lessons.some(l => l.id === currentLesson.id));

  const handleMarkComplete = () => {
    markLessonComplete(course.id, currentLesson.id);
    toast.success('Lesson marked as complete!');
    if (currentSection?.quiz && !getQuizResult(course.id, currentSection.quiz.id)) {
      const allSectionLessons = currentSection.lessons;
      const allDone = allSectionLessons.every(l => isLessonComplete(course.id, l.id) || l.id === currentLesson.id);
      if (allDone) {
        setTimeout(() => setActiveQuiz({ quiz: currentSection.quiz!, sectionId: currentSection.id }), 600);
      }
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 overflow-hidden">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white border-b border-gray-700 flex items-center justify-between px-4 py-2 flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/my-learning" className="text-gray-400 hover:text-white transition-colors">
            <BookOpen className="w-5 h-5" />
          </Link>
          <span className="text-sm font-medium truncate max-w-xs">{course.title}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <Progress value={progress} className="w-32 h-2 bg-gray-700" />
            <span className="text-xs text-gray-400">{progress}% complete</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(o => !o)}
            className="text-gray-400 hover:text-white"
          >
            {sidebarOpen ? 'Hide Content' : 'Show Content'}
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Video Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Video Player */}
          <div className="relative bg-black flex-1 flex items-center justify-center">
            <iframe
              key={currentLesson.videoUrl}
              src={currentLesson.videoUrl}
              title={currentLesson.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          {/* Lesson Info Bar */}
          <div className="bg-white border-t px-4 py-3 flex items-center justify-between gap-4 flex-shrink-0">
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-gray-900 truncate">{currentLesson.title}</h2>
              <p className="text-sm text-gray-500">{currentLesson.sectionTitle} · {currentLesson.duration}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                variant="outline"
                size="sm"
                disabled={!prevLesson}
                onClick={() => prevLesson && navigate(`/course/${id}/lesson/${prevLesson.id}`)}
              >
                <ChevronLeft className="w-4 h-4 mr-1" /> Prev
              </Button>
              {isLessonComplete(course.id, currentLesson.id) ? (
                <Badge className="bg-green-100 text-green-700 border-green-200">
                  <CheckCircle className="w-3 h-3 mr-1" /> Done
                </Badge>
              ) : (
                <Button size="sm" onClick={handleMarkComplete} className="bg-green-600 hover:bg-green-700">
                  <CheckSquare className="w-4 h-4 mr-1" /> Mark Complete
                </Button>
              )}
              <Button
                size="sm"
                disabled={!nextLesson}
                onClick={() => nextLesson && navigate(`/course/${id}/lesson/${nextLesson.id}`)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Curriculum Sidebar */}
        {sidebarOpen && (
          <div className="w-80 bg-white border-l flex flex-col overflow-hidden flex-shrink-0">
            <div className="px-4 py-3 border-b bg-gray-50">
              <h3 className="font-semibold text-gray-900">Course Content</h3>
              <p className="text-xs text-gray-500 mt-0.5">{totalLessons} lessons</p>
            </div>
            <div className="overflow-y-auto flex-1">
              {course.curriculum.map((section) => {
                const sectionLessons = section.lessons.length;
                const completedInSection = section.lessons.filter(l => isLessonComplete(course.id, l.id)).length;
                const quizResult = section.quiz ? getQuizResult(course.id, section.quiz.id) : null;

                return (
                  <div key={section.id}>
                    <div className="px-4 py-2 bg-gray-50 border-b sticky top-0">
                      <div className="font-medium text-sm text-gray-900">{section.title}</div>
                      <div className="text-xs text-gray-500">{completedInSection}/{sectionLessons} completed</div>
                    </div>
                    {section.lessons.map((lesson) => {
                      const isActive = lesson.id === currentLesson.id;
                      const isDone = isLessonComplete(course.id, lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => navigate(`/course/${id}/lesson/${lesson.id}`)}
                          className={`w-full text-left px-4 py-3 flex items-start gap-3 border-b hover:bg-gray-50 transition-colors ${isActive ? 'bg-blue-50 border-l-2 border-l-blue-500' : ''}`}
                        >
                          <div className="mt-0.5 flex-shrink-0">
                            {isDone ? (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : isActive ? (
                              <Play className="w-4 h-4 text-blue-500 fill-blue-500" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm truncate ${isActive ? 'font-medium text-blue-700' : 'text-gray-700'}`}>
                              {lesson.title}
                            </p>
                            <p className="text-xs text-gray-400">{lesson.duration}</p>
                          </div>
                        </button>
                      );
                    })}
                    {section.quiz && (
                      <button
                        onClick={() => setActiveQuiz({ quiz: section.quiz!, sectionId: section.id })}
                        className="w-full text-left px-4 py-3 flex items-center gap-3 border-b hover:bg-gray-50 transition-colors"
                      >
                        <CheckSquare className={`w-4 h-4 flex-shrink-0 ${quizResult ? 'text-green-500' : 'text-orange-400'}`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-700">{section.quiz.title}</p>
                          {quizResult ? (
                            <p className="text-xs text-green-600">{quizResult.score}/{quizResult.total} correct</p>
                          ) : (
                            <p className="text-xs text-orange-500">Not attempted</p>
                          )}
                        </div>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {activeQuiz && (
        <QuizModal
          quiz={activeQuiz.quiz}
          courseId={course.id}
          sectionId={activeQuiz.sectionId}
          onClose={() => setActiveQuiz(null)}
        />
      )}
    </div>
  );
}
