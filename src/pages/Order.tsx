import { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';

export default function Order() {
  const [cart, setCart] = useState([
    { id: 1, name: 'Al Capone', price: 2.5, quantity: 2, img: 'almond' },
    { id: 2, name: 'J.Coccino', price: 4.5, quantity: 1, img: 'cappuccino' },
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-[#2d241e] mb-12">Complete Your Order</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-[#e6dfd8] shadow-sm">
              <h2 className="text-2xl font-bold text-[#2d241e] mb-6 flex items-center gap-2">
                <ShoppingCart className="text-[#f97316]" /> Your Cart
              </h2>
              
              {cart.length === 0 ? (
                <p className="text-[#6b5a4e] text-center py-8">Your cart is empty.</p>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 pb-6 border-b border-[#e6dfd8] last:border-0 last:pb-0">
                      <img 
                        src={`https://picsum.photos/seed/${item.img}/100/100`} 
                        alt={item.name} 
                        className="w-24 h-24 rounded-xl object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-grow">
                        <h3 className="text-lg font-bold text-[#2d241e]">{item.name}</h3>
                        <p className="text-[#f97316] font-medium">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-3 bg-[#fdfbf7] rounded-full px-3 py-1 border border-[#e6dfd8]">
                        <button onClick={() => updateQuantity(item.id, -1)} className="text-[#6b5a4e] hover:text-[#f97316]">
                          <Minus size={16} />
                        </button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="text-[#6b5a4e] hover:text-[#f97316]">
                          <Plus size={16} />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl p-6 border border-[#e6dfd8] shadow-sm sticky top-24">
              <h2 className="text-2xl font-bold text-[#2d241e] mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-[#6b5a4e]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#2d241e]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span className="font-medium text-[#2d241e]">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-medium text-[#2d241e]">$3.99</span>
                </div>
                <div className="border-t border-[#e6dfd8] pt-4 flex justify-between items-center">
                  <span className="text-xl font-bold text-[#2d241e]">Total</span>
                  <span className="text-2xl font-bold text-[#f97316]">${(total + 3.99).toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-[#f97316] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#ea580c] transition-colors shadow-md shadow-orange-500/20">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
