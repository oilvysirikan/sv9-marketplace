import { CreditCard, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../stores/cart';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCartStore();

  const handlePayment = async () => {
    alert('Payment processing...');
    clearCart();
    navigate('/');
  };

  return (
    <div className="pb-20">
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <CreditCard className="text-green-500" size={24} />
          <h1 className="text-lg font-bold">Checkout</h1>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="p-8 text-center">
          <div className="text-gray-400 mb-4">
            <CheckCircle size={64} />
          </div>
          <h2 className="text-lg font-medium mb-2">Cart is empty</h2>
          <p className="text-gray-500 mb-4">Add items to your cart to checkout</p>
          <button
            onClick={() => navigate('/')}
            className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium"
          >
            Browse Listings
          </button>
        </div>
      ) : (
        <div className="p-4 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h2 className="font-bold mb-3">Order Summary</h2>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.title} x{item.quantity}</span>
                  <span>฿{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between font-bold">
              <span>Total</span>
              <span>฿{total.toLocaleString()}</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h2 className="font-bold mb-3">Payment Method</h2>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" defaultChecked className="accent-green-500" />
                <span>Card (Stripe)</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" className="accent-green-500" />
                <span>PromptPay</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" className="accent-green-500" />
                <span>TrueMoney</span>
              </label>
            </div>
          </div>

          <button
            onClick={handlePayment}
            className="w-full bg-green-500 text-white py-3 rounded-lg font-medium"
          >
            Pay ฿{total.toLocaleString()}
          </button>
        </div>
      )}
    </div>
  );
}
