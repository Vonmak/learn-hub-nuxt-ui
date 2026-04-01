import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

export function InstructorSignupPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    expertise: '',
    experience: '',
    bio: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      toast.success('Application submitted successfully! We will review your application and get back to you within 48 hours.');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Become an Instructor</h1>
          <p className="text-xl opacity-90">Share your knowledge with millions of learners</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Progress Steps */}
        <div className="flex justify-between mb-12">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center flex-1">
              <div className="flex flex-col items-center w-full">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= num ? 'bg-purple-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {step > num ? <CheckCircle className="w-6 h-6" /> : num}
                </div>
                <span className="text-sm mt-2 text-gray-600">
                  {num === 1 ? 'Personal Info' : num === 2 ? 'Expertise' : 'Bio'}
                </span>
              </div>
              {num < 3 && (
                <div className={`flex-1 h-1 mx-2 ${step > num ? 'bg-purple-600' : 'bg-gray-300'}`} />
              )}
            </div>
          ))}
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <>
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input 
                    id="name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your full name"
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input 
                    id="email" 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="your@email.com"
                    required 
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <Label htmlFor="expertise">Area of Expertise *</Label>
                  <Input 
                    id="expertise"
                    value={formData.expertise}
                    onChange={(e) => setFormData({...formData, expertise: e.target.value})}
                    placeholder="e.g., Web Development, Mathematics, Business"
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="experience">Years of Experience *</Label>
                  <Input 
                    id="experience"
                    type="number"
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    placeholder="5"
                    required 
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <Label htmlFor="bio">Professional Bio *</Label>
                  <Textarea 
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    placeholder="Tell us about your teaching experience and qualifications..."
                    rows={8}
                    required 
                  />
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">What happens next?</h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• We'll review your application within 48 hours</li>
                    <li>• You'll receive an email with next steps</li>
                    <li>• Complete instructor training</li>
                    <li>• Start creating and publishing courses</li>
                  </ul>
                </div>
              </>
            )}

            <div className="flex gap-4">
              {step > 1 && (
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setStep(step - 1)}
                  className="flex-1"
                >
                  Back
                </Button>
              )}
              <Button 
                type="submit" 
                className="flex-1 bg-purple-600 hover:bg-purple-700"
              >
                {step === 3 ? 'Submit Application' : 'Continue'}
              </Button>
            </div>
          </form>
        </Card>

        {/* Benefits */}
        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">Earn Money</div>
            <p className="text-gray-600">Get paid for every course sale</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">Global Reach</div>
            <p className="text-gray-600">Teach students worldwide</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">Flexibility</div>
            <p className="text-gray-600">Create on your schedule</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
