"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, 
  Smartphone, 
  Wallet, 
  Building2, 
  Truck, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  MapPin,
  Lock,
  ChevronDown,
  ShoppingBag
} from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";


const paymentMethods = [
  { id: "card", title: "Credit / Debit Card", icon: CreditCard },
  { id: "upi", title: "UPI", icon: Smartphone },
  { id: "paypal", title: "PayPal", icon: Wallet },
  { id: "netbanking", title: "Net Banking", icon: Building2 },
  { id: "cod", title: "Cash on Delivery", icon: Truck },
];

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const { items, clearCart } = useCartStore();
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = items.length > 0 ? 99 : 0;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + shipping + taxes;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.address || !formData.city || !formData.state || !formData.pinCode) {
      toast.error("Missing Information", {
        description: "Please fill out all shipping details before placing the order.",
      });
      return;
    }

    if (items.length === 0) {
      toast.error("Empty Cart", {
        description: "Your cart is empty.",
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setOrderId(`GZ-${Math.floor(Math.random() * 1000000)}`);
      clearCart();
      toast.success("Order placed successfully!", {
        description: "You will receive a confirmation email shortly.",
      });
    }, 2500);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-zinc-500 mb-6">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Your checkout is empty</h2>
        <p className="text-zinc-400 mb-8 max-w-md text-center">Looks like you haven&apos;t added anything to your cart yet. Browse our collection to find something you like.</p>
        <Link 
          href="/"
          className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl text-center space-y-6 shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto"
          >
            <CheckCircle2 size={48} />
          </motion.div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-white">Order Confirmed</h2>
            <p className="text-zinc-400">Order #{orderId}</p>
          </div>
          
          <div className="bg-white/5 p-4 rounded-xl text-left space-y-2 text-sm text-zinc-300">
            <div className="flex justify-between">
              <span>Amount Paid</span>
              <span className="font-semibold text-white">₹{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Method</span>
              <span className="capitalize">{selectedPayment.replace('card', 'Credit/Debit Card')}</span>
            </div>
          </div>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-white text-black py-4 rounded-full font-semibold hover:bg-zinc-200 transition-colors"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-4 items-center mb-8 text-sm text-zinc-400 font-medium tracking-wide">
        <span className="hover:text-white cursor-pointer transition-colors">Cart</span>
        <ChevronRight size={16} />
        <span className="text-white">Checkout</span>
        <ChevronRight size={16} />
        <span>Confirmation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Forms */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Shipping Address */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
                <MapPin size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Shipping Details</h2>
            </div>
            
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-zinc-400 px-1">First Name</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="John" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-zinc-400 px-1">Last Name</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Doe" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-zinc-400 px-1">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-zinc-400 px-1">Street Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="123 Main St, Apt 4B" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2 md:col-span-1">
                  <label className="text-sm text-zinc-400 px-1">City</label>
                  <input type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="Mumbai" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                </div>
                <div className="space-y-2 md:col-span-1">
                  <label className="text-sm text-zinc-400 px-1">State</label>
                  <input type="text" name="state" value={formData.state} onChange={handleInputChange} placeholder="Maharashtra" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                </div>
                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-sm text-zinc-400 px-1">PIN Code</label>
                  <input type="text" name="pinCode" value={formData.pinCode} onChange={handleInputChange} placeholder="400001" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                </div>
              </div>
            </form>
          </section>

          {/* Payment Options */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-500/20 text-rose-400 rounded-lg">
                  <ShieldCheck size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Payment</h2>
              </div>
              <div className="flex items-center gap-1 text-xs text-zinc-400 bg-black/30 px-3 py-1.5 rounded-full">
                <Lock size={12} />
                <span>Secure 256-bit SSL</span>
              </div>
            </div>

            <div className="space-y-4">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = selectedPayment === method.id;
                
                return (
                  <div 
                    key={method.id}
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isSelected 
                        ? 'bg-indigo-500/10 border-indigo-500/50' 
                        : 'bg-black/20 border-white/10 hover:border-white/20 hover:bg-white/5'
                    }`}
                  >
                    <label className="flex items-center justify-between p-5 cursor-pointer select-none">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-indigo-500 text-white' : 'bg-white/5 text-zinc-400'
                        }`}>
                          <Icon size={20} />
                        </div>
                        <span className={`font-semibold text-lg transition-colors ${
                          isSelected ? 'text-white' : 'text-zinc-300'
                        }`}>
                          {method.title}
                        </span>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isSelected ? 'border-indigo-500' : 'border-zinc-600'
                      }`}>
                        {isSelected && <div className="w-3 h-3 bg-indigo-500 rounded-full" />}
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        value={method.id}
                        checked={isSelected}
                        onChange={() => setSelectedPayment(method.id)}
                        className="hidden" 
                      />
                    </label>

                    {/* Payment Method Details (Expandable) */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 border-t border-white/5 mt-2">
                            
                            {/* Card Payment Form */}
                            {method.id === "card" && (
                              <div className="space-y-4 pt-4">
                                <div className="space-y-2">
                                  <label className="text-sm text-zinc-400 px-1">Card Number</label>
                                  <div className="relative">
                                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                                    <CreditCard className="absolute left-4 top-3.5 text-zinc-500" size={20} />
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <label className="text-sm text-zinc-400 px-1">Expiry Date</label>
                                    <input type="text" placeholder="MM/YY" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                                  </div>
                                  <div className="space-y-2">
                                    <label className="text-sm text-zinc-400 px-1">CVC</label>
                                    <input type="password" placeholder="123" maxLength={3} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm text-zinc-400 px-1">Cardholder Name</label>
                                  <input type="text" placeholder="John Doe" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                                </div>
                              </div>
                            )}

                            {/* UPI Payment Form */}
                            {method.id === "upi" && (
                              <div className="space-y-4 pt-4">
                                <p className="text-sm text-zinc-400 mb-2">Enter your UPI ID to receive a payment request on your UPI app.</p>
                                <div className="space-y-2">
                                  <label className="text-sm text-zinc-400 px-1">UPI ID / VPA</label>
                                  <div className="relative">
                                    <input type="text" placeholder="username@upi" className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600" />
                                    <Smartphone className="absolute left-4 top-3.5 text-zinc-500" size={20} />
                                  </div>
                                </div>
                                <div className="flex gap-2 mt-4">
                                  {['@ybl', '@okhana', '@paytm', '@ibl'].map(suffix => (
                                    <button type="button" key={suffix} className="text-xs bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 hover:bg-white/10 text-zinc-300 transition-colors">
                                      {suffix}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Net Banking Form */}
                            {method.id === "netbanking" && (
                              <div className="space-y-4 pt-4">
                                <p className="text-sm text-zinc-400 mb-2">Select your bank from the dropdown to proceed with net banking.</p>
                                <div className="space-y-2 relative">
                                  <label className="text-sm text-zinc-400 px-1">Select Bank</label>
                                  <select className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-10 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all appearance-none cursor-pointer">
                                    <option value="" disabled selected>Choose your bank</option>
                                    <option value="hdfc">HDFC Bank</option>
                                    <option value="icici">ICICI Bank</option>
                                    <option value="sbi">State Bank of India</option>
                                    <option value="axis">Axis Bank</option>
                                    <option value="kotak">Kotak Mahindra Bank</option>
                                  </select>
                                  <ChevronDown className="absolute right-4 top-[38px] text-zinc-500 pointer-events-none" size={20} />
                                </div>
                              </div>
                            )}

                            {/* PayPal Form */}
                            {method.id === "paypal" && (
                              <div className="pt-4 text-center py-6">
                                <p className="text-zinc-300 text-sm mb-4">You will be redirected to PayPal to complete your purchase securely.</p>
                                <div className="w-24 h-8 bg-zinc-800 rounded mx-auto flex items-center justify-center text-zinc-500 italic font-serif opacity-50">PayPal</div>
                              </div>
                            )}

                            {/* COD Form */}
                            {method.id === "cod" && (
                              <div className="pt-4">
                                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-4">
                                  <Truck className="text-amber-500 shrink-0 mt-1" size={20} />
                                  <div>
                                    <h4 className="text-amber-500 font-medium mb-1">Pay on Delivery</h4>
                                    <p className="text-amber-500/80 text-sm">You can pay via Cash, UPI, or Card at the time of delivery. A standard fee of ₹50 may apply.</p>
                                  </div>
                                </div>
                              </div>
                            )}

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Summary */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-28 space-y-6">
            <section className="bg-zinc-900 border border-white/10 rounded-3xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white tracking-tight mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-24 rounded-xl overflow-hidden bg-white/5 shrink-0 relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image || "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80"} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-0 right-0 w-6 h-6 bg-black/60 backdrop-blur-md rounded-bl-xl text-xs flex items-center justify-center font-medium">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1 py-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-medium text-white line-clamp-2 leading-tight">{item.name}</h3>
                        <p className="text-sm text-zinc-500 mt-1">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-white">₹{item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10 text-sm font-medium">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="text-white">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping</span>
                  <span className="text-white">₹{shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Taxes (5% GST)</span>
                  <span className="text-white">₹{taxes.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-end pt-6 mt-6 border-t border-white/10">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Total</p>
                  <p className="text-3xl font-bold text-white tracking-tight">₹{total.toLocaleString()}</p>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full mt-8 bg-white text-black py-4 rounded-xl font-bold text-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full"
                    />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Pay ₹{total.toLocaleString()}</span>
                    <Lock size={18} className="text-zinc-600 mt-0.5 group-hover:text-zinc-900 transition-colors" />
                  </>
                )}
              </button>
              
              <p className="text-center text-xs text-zinc-500 mt-4 max-w-[250px] mx-auto leading-relaxed">
                By placing your order you agree to our Terms of Service and Privacy Policy.
              </p>
            </section>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}} />
    </div>
  );
}
