import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { PaymentModal } from '../components/PaymentModal';
import { ShoppingCart, Trash2, Tag, X, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';

export function CartPage() {
  const { cart, removeFromCart, appliedCoupon, applyCoupon, removeCoupon, getDiscountedTotal } = useApp();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [paymentOpen, setPaymentOpen] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + parseFloat(item.price.replace('$', '')), 0);
  const discountAmount = appliedCoupon ? subtotal * (appliedCoupon.discount / 100) : 0;
  const total = getDiscountedTotal(subtotal);

  const handleApplyCoupon = () => {
    setCouponError('');
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput.trim());
    if (success) {
      toast.success('Coupon applied!');
      setCouponInput('');
    } else {
      setCouponError('Invalid code. Try: SAVE20, NEWUSER50, LEARN10, FLASH30');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <ShoppingCart className="w-20 h-20 text-gray-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-6">Add courses to your cart and start learning today!</p>
          <Link to="/courses"><Button className="bg-blue-600 hover:bg-blue-700">Browse Courses</Button></Link>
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
                  <img src={item.image} alt={item.title} className="w-32 h-20 object-cover rounded-lg" />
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
                      variant="ghost" size="icon"
                      onClick={() => { removeFromCart(item.id); toast.success('Removed from cart'); }}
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

              {/* Coupon */}
              <div className="mb-5">
                <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                  <Tag className="w-4 h-4" /> Coupon Code
                </p>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <div>
                        <p className="text-sm font-medium text-green-800">{appliedCoupon.code}</p>
                        <p className="text-xs text-green-600">{appliedCoupon.description}</p>
                      </div>
                    </div>
                    <button onClick={removeCoupon}><X className="w-4 h-4 text-gray-400 hover:text-gray-600" /></button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponInput}
                      onChange={e => { setCouponInput(e.target.value.toUpperCase()); setCouponError(''); }}
                      onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                      className="flex-1 text-sm"
                    />
                    <Button onClick={handleApplyCoupon} variant="outline" size="sm">Apply</Button>
                  </div>
                )}
                {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({cart.length} course{cart.length > 1 ? 's' : ''})</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-green-600">
                    <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Discount ({appliedCoupon.discount}%)</span>
                    <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total</span>
                    <div className="text-right">
                      {appliedCoupon && (
                        <div className="text-sm text-gray-400 line-through">${subtotal.toFixed(2)}</div>
                      )}
                      <span className="font-bold text-blue-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => setPaymentOpen(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 mb-3"
              >
                Proceed to Checkout
              </Button>
              <Link to="/courses">
                <Button variant="outline" className="w-full">Continue Shopping</Button>
              </Link>
              <p className="text-xs text-gray-400 mt-3 text-center">Try: SAVE20 · NEWUSER50 · LEARN10 · FLASH30</p>
            </Card>
          </div>
        </div>
      </div>

      <PaymentModal
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        courses={cart}
        subtotal={subtotal}
        discountAmount={discountAmount}
        total={total}
        couponCode={appliedCoupon?.code}
      />
    </div>
  );
}
