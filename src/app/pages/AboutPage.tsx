import { Card } from '../components/ui/card';
import { Target, Users, Award, Heart } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About LearnHub</h1>
          <p className="text-xl opacity-90">Empowering learners worldwide</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose max-w-none mb-12">
          <Card className="p-8">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-4">
              LearnHub is dedicated to making quality education accessible to everyone, everywhere. 
              We believe that learning should have no boundaries, whether you're a primary school 
              student or pursuing a master's degree.
            </p>
            <p className="text-lg text-gray-700">
              Our platform connects passionate instructors with eager learners, creating a vibrant 
              community of knowledge sharing and personal growth.
            </p>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be the world's leading platform for accessible, quality education
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">50K+ Students</h3>
            <p className="text-gray-600">
              Learners from over 150 countries worldwide
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Expert Instructors</h3>
            <p className="text-gray-600">
              200+ certified professionals teaching on our platform
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Student Success</h3>
            <p className="text-gray-600">
              98% of students achieve their learning goals
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
