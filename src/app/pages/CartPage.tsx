import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';

export function CartPage() {
  const { cart, removeFromCart, enrollInCourse } = useApp();

  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('$', ''));
    return sum + price;
  }, 0);

  const handleCheckout = () => {
    cart.forEach(item => enrollInCourse(item));
    toast.success('Enrolled successfully! Check "My Learning" to start your courses.');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <ShoppingCart className="w-20 h-20 text-gray-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-6">
            Add courses to your cart and start learning today!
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
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.id} className="p-6">
                <div className="flex gap-6">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-32 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <Link to={`/course/${item.id}`} className="hover:text-blue-600">
                      <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                    </Link>
                    <p className="text-sm text-gray-600 mb-2">By {item.instructor}</p>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600">{item.duration}</span>
                      <span className="text-sm text-gray-600">{item.level}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        removeFromCart(item.id);
                        toast.success('Removed from cart');
                      }}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                    <div className="text-xl font-bold text-blue-600">{item.price}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 sticky top-20">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-blue-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 mb-3"
              >
                Checkout
              </Button>
              
              <Link to="/courses">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
