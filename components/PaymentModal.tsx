import React, { useState, useEffect } from 'react';
import CloseIcon from './icons/CloseIcon';
import LockClosedIcon from './icons/LockClosedIcon';
import CheckIcon from './icons/CheckIcon';
import { User } from '../types';

// --- IMPORTANT: REPLACE WITH YOUR REAL PUBLIC KEY FROM FLUTTERWAVE DASHBOARD ---
const FLUTTERWAVE_PUBLIC_KEY = "FLWPUBK_TEST-YOUR-PUBLIC-KEY-HERE"; 
// -----------------------------------------------------------------------------

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  price: string;
  planName: string;
  currentUser: User | null;
}

// Declare the FlutterwaveCheckout function from the window object
declare global {
    interface Window {
        FlutterwaveCheckout: (config: any) => void;
    }
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onSuccess, price, planName, currentUser }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Form state
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (isOpen) {
      // Reset state when modal opens
      setIsLoading(false);
      setIsSuccess(false);
      if (currentUser?.email) {
        setEmail(currentUser.email);
      }
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const handleFlutterwavePayment = (e: React.FormEvent) => {
    e.preventDefault();

    if (FLUTTERWAVE_PUBLIC_KEY === "FLWPUBK_TEST-YOUR-PUBLIC-KEY-HERE") {
        alert("Integration Info: Please replace the FLUTTERWAVE_PUBLIC_KEY in components/PaymentModal.tsx with your actual key from the Flutterwave dashboard.");
        return;
    }

    if (!window.FlutterwaveCheckout) {
        alert("Flutterwave script is not loaded yet. Please check your internet connection.");
        return;
    }

    // Remove the '$' and convert to number
    const numericPrice = parseFloat(price.replace('$', ''));

    const config = {
      public_key: FLUTTERWAVE_PUBLIC_KEY,
      tx_ref: Date.now().toString(), // Unique transaction reference
      amount: numericPrice,
      currency: "USD", // Change this if you want NGN or other currencies
      payment_options: "card,mobilemoney,ussd",
      customer: {
        email: email,
        phone_number: phone,
        name: name,
      },
      customizations: {
        title: "KielTech Subscription",
        description: `Payment for ${planName}`,
        logo: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", // Placeholder logo
      },
      callback: (data: any) => {
        // Check status in console or verify on backend in production
        console.log("Payment success:", data);
        setIsSuccess(true);
        setTimeout(() => {
             onSuccess();
        }, 2000);
      },
      onclose: () => {
        // Handle modal close if needed
        console.log("Payment modal closed");
      },
    };

    window.FlutterwaveCheckout(config);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 z-[70] flex items-center justify-center p-4 animate-fade-in-up"
      style={{ animationDuration: '0.3s' }}
      onClick={!isLoading ? onClose : undefined}
    >
      <div 
        className="bg-card dark:bg-k-secondary rounded-xl shadow-2xl w-full max-w-md relative overflow-hidden border border-border dark:border-k-border"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-background dark:bg-k-primary px-6 py-4 border-b border-border dark:border-k-border flex justify-between items-center">
            <div className="flex items-center gap-2 text-foreground dark:text-k-foreground">
                <LockClosedIcon className="w-5 h-5 text-primary dark:text-k-accent" />
                <span className="font-semibold">Secure Checkout</span>
            </div>
            {!isLoading && !isSuccess && (
                <button onClick={onClose} className="text-muted-foreground dark:text-k-muted hover:text-foreground dark:hover:text-k-foreground transition-colors">
                    <CloseIcon className="w-5 h-5" />
                </button>
            )}
        </div>

        {isSuccess ? (
            <div className="p-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 animate-bounce">
                    <CheckIcon className="w-8 h-8 text-green-600 dark:text-green-400" strokeWidth={3} />
                </div>
                <h3 className="text-2xl font-bold text-foreground dark:text-k-foreground mb-2">Payment Successful!</h3>
                <p className="text-muted-foreground dark:text-k-muted">Your {planName} is now active.</p>
            </div>
        ) : (
            <div className="p-6">
                {/* Order Summary */}
                <div className="mb-6 p-4 bg-background dark:bg-k-primary rounded-lg border border-border dark:border-k-border flex justify-between items-center">
                    <div>
                        <p className="text-sm text-muted-foreground dark:text-k-muted">Total to pay</p>
                        <p className="text-2xl font-bold text-foreground dark:text-k-foreground">{price}</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold text-foreground dark:text-k-foreground">{planName}</p>
                        <p className="text-xs text-muted-foreground dark:text-k-muted">Billed monthly</p>
                    </div>
                </div>

                <form onSubmit={handleFlutterwavePayment} className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-muted-foreground dark:text-k-muted mb-1">Full Name</label>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                            required
                            className="w-full px-3 py-2 bg-background dark:bg-k-primary border border-border dark:border-k-border rounded-md text-foreground dark:text-k-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 dark:focus:ring-k-accent/50"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground dark:text-k-muted mb-1">Email Address</label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@example.com"
                            required
                            className="w-full px-3 py-2 bg-background dark:bg-k-primary border border-border dark:border-k-border rounded-md text-foreground dark:text-k-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 dark:focus:ring-k-accent/50"
                        />
                    </div>

                     <div>
                        <label className="block text-sm font-medium text-muted-foreground dark:text-k-muted mb-1">Phone Number</label>
                        <input 
                            type="tel" 
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="08012345678"
                            required
                            className="w-full px-3 py-2 bg-background dark:bg-k-primary border border-border dark:border-k-border rounded-md text-foreground dark:text-k-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 dark:focus:ring-k-accent/50"
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full mt-6 bg-[#F5A623] text-white font-bold py-3 px-4 rounded-md hover:opacity-90 transition-all flex items-center justify-center gap-2"
                    >
                        Pay with Flutterwave
                    </button>
                    
                    <p className="text-xs text-center text-muted-foreground dark:text-k-muted mt-4 flex items-center justify-center gap-1">
                        <LockClosedIcon className="w-3 h-3" />
                        Secured by Flutterwave
                    </p>
                </form>
            </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;