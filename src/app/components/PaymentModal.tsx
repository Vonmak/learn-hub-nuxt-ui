import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { useApp } from '../context/AppContext';
import { Course } from '../data/courses';
import { CreditCard, Lock, CheckCircle, Receipt, Tag, ExternalLink } from 'lucide-react';

type Step = 'form' | 'processing' | 'success';

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  courses: Course[];
  subtotal: number;
  discountAmount: number;
  total: number;
  couponCode?: string;
}

function formatCard(value: string) {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

export function PaymentModal({ open, onOpenChange, courses, subtotal, discountAmount, total, couponCode }: PaymentModalProps) {
  const { placeOrder } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('form');
  const [order, setOrder] = useState<ReturnType<typeof placeOrder> | null>(null);

  // Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter a 16-digit card number';
    if (expiry.length < 5) e.expiry = 'Enter a valid expiry (MM/YY)';
    if (cvv.length < 3) e.cvv = 'Enter a 3-digit CVV';
    if (!cardName.trim()) e.cardName = 'Enter the cardholder name';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStep('processing');
    await new Promise(r => setTimeout(r, 1800));
    const placed = placeOrder(courses, subtotal, discountAmount, total, couponCode);
    setOrder(placed);
    setStep('success');
  };

  const handleClose = () => {
    if (step === 'success') {
      onOpenChange(false);
      setTimeout(() => { setStep('form'); setOrder(null); }, 300);
      navigate('/my-learning');
    } else {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={step !== 'processing' ? onOpenChange : undefined}>
      <DialogContent className="sm:max-w-md">
        {step === 'form' && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" /> Secure Checkout
              </DialogTitle>
            </DialogHeader>

            {/* Order summary strip */}
            <div className="bg-gray-50 rounded-lg p-3 text-sm space-y-1">
              {courses.map(c => (
                <div key={c.id} className="flex justify-between">
                  <span className="text-gray-700 truncate max-w-[75%]">{c.title}</span>
                  <span className="font-medium">{c.price}</span>
                </div>
              ))}
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600 pt-1 border-t">
                  <span className="flex items-center gap-1"><Tag className="w-3 h-3" /> {couponCode}</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base pt-1 border-t">
                <span>Total</span>
                <span className="text-blue-600">${total.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handlePay} className="space-y-4">
              <div>
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input
                  id="cardName"
                  placeholder="Jane Smith"
                  value={cardName}
                  onChange={e => { setCardName(e.target.value); setErrors(er => ({ ...er, cardName: '' })); }}
                  className="mt-1"
                />
                {errors.cardName && <p className="text-xs text-red-500 mt-1">{errors.cardName}</p>}
              </div>
              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <div className="relative mt-1">
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={e => { setCardNumber(formatCard(e.target.value)); setErrors(er => ({ ...er, cardNumber: '' })); }}
                    maxLength={19}
                    className="pr-10"
                  />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                {errors.cardNumber && <p className="text-xs text-red-500 mt-1">{errors.cardNumber}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="expiry">Expiry</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={e => { setExpiry(formatExpiry(e.target.value)); setErrors(er => ({ ...er, expiry: '' })); }}
                    maxLength={5}
                    className="mt-1"
                  />
                  {errors.expiry && <p className="text-xs text-red-500 mt-1">{errors.expiry}</p>}
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={cvv}
                    onChange={e => { setCvv(e.target.value.replace(/\D/g, '').slice(0, 3)); setErrors(er => ({ ...er, cvv: '' })); }}
                    maxLength={3}
                    type="password"
                    className="mt-1"
                  />
                  {errors.cvv && <p className="text-xs text-red-500 mt-1">{errors.cvv}</p>}
                </div>
              </div>

              <p className="text-xs text-gray-400 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Your payment details are encrypted and secure. (Demo only — no real charge)
              </p>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-base py-5">
                Pay ${total.toFixed(2)}
              </Button>
            </form>
          </>
        )}

        {step === 'processing' && (
          <div className="py-12 text-center">
            <div className="relative mx-auto w-16 h-16 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
              <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">Processing payment…</h2>
            <p className="text-sm text-gray-500">Please don't close this window.</p>
          </div>
        )}

        {step === 'success' && order && (
          <div className="py-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-9 h-9 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Payment successful!</h2>
              <p className="text-gray-500 text-sm">You're all enrolled and ready to learn.</p>
            </div>

            {/* Receipt */}
            <div className="bg-gray-50 rounded-xl p-4 mb-5 space-y-2 text-sm">
              <div className="flex items-center gap-2 mb-2">
                <Receipt className="w-4 h-4 text-gray-500" />
                <span className="font-semibold text-gray-700">Receipt #{order.receiptId}</span>
                <Badge className="bg-green-100 text-green-700 ml-auto">Paid</Badge>
              </div>
              {order.courses.map(c => (
                <div key={c.id} className="flex justify-between text-gray-600">
                  <span className="truncate max-w-[75%]">{c.title}</span>
                  <span>{c.price}</span>
                </div>
              ))}
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-green-600 pt-1 border-t">
                  <span>Discount ({order.couponCode})</span>
                  <span>-${order.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-gray-900 pt-1 border-t">
                <span>Total charged</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-400 pt-1">{order.date.toLocaleString()}</p>
            </div>

            <Button onClick={handleClose} className="w-full bg-blue-600 hover:bg-blue-700">
              <ExternalLink className="w-4 h-4 mr-2" /> Go to My Learning
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
