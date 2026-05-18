import { useState } from 'react';
import { useCart } from '../context/CartContext';
import TopNavBar from '../components/TopNavBar';

export default function Checkout({ navigate }: { navigate: (path: string) => void }) {
  const { cartItems, cartTotal, updateQuantity, clearCart } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');

  const deliveryCost = deliveryMethod === 'express' ? 45 : 0;
  const finalTotal = cartTotal + deliveryCost;

  const handlePlaceOrder = () => {
    setStep(3);
    // Ideally here we would also send order to Supabase
    if (clearCart) clearCart();
  };

  return (
    <div className="bg-background text-on-background min-h-screen font-body-md text-body-md antialiased flex flex-col">
      <TopNavBar navigate={navigate} />
      <main className="max-w-container-max mx-auto px-lg pt-[120px] pb-xxl grid grid-cols-1 lg:grid-cols-12 gap-xl flex-grow w-full">
        <div className="lg:col-span-8 flex flex-col gap-xl">
          <nav aria-label="Progress">
            <ol className="flex items-center gap-sm md:gap-md" role="list">
              <li className={`flex items-center ${step >= 1 ? 'text-primary' : 'text-on-surface-variant'} font-label-md text-label-md`}>
                <span className={`flex items-center justify-center w-8 h-8 rounded-full ${step > 1 ? 'bg-primary text-on-primary' : step === 1 ? 'bg-primary-container text-on-primary-container' : 'border-2 border-outline-variant'} mr-sm`}>
                  {step > 1 ? <span className="material-symbols-outlined text-[16px]">check</span> : '1'}
                </span>
                <span className={step >= 1 ? 'font-bold' : ''}>Shipping</span>
              </li>
              <li className={`h-px flex-1 hidden sm:block ${step >= 2 ? 'bg-primary' : 'bg-outline-variant'}`}></li>
              <li className={`flex items-center ${step >= 2 ? 'text-primary' : 'text-on-surface'} font-label-md text-label-md`}>
                <span className={`flex items-center justify-center w-8 h-8 rounded-full ${step > 2 ? 'bg-primary text-on-primary' : step === 2 ? 'bg-primary-container text-on-primary-container' : 'border-2 border-outline-variant'} mr-sm`}>
                  {step > 2 ? <span className="material-symbols-outlined text-[16px]">check</span> : '2'}
                </span>
                <span className={step >= 2 ? 'font-bold' : 'text-on-surface-variant'}>Payment</span>
              </li>
              <li className={`h-px flex-1 hidden sm:block ${step >= 3 ? 'bg-primary' : 'bg-outline-variant'}`}></li>
              <li className={`flex items-center ${step >= 3 ? 'text-primary' : 'text-on-surface'} font-label-md text-label-md`}>
                <span className={`flex items-center justify-center w-8 h-8 rounded-full ${step === 3 ? 'bg-primary-container text-on-primary-container' : 'border-2 border-outline-variant'} mr-sm`}>
                  3
                </span>
                <span className={step >= 3 ? 'font-bold' : 'text-on-surface-variant'}>Confirm</span>
              </li>
            </ol>
          </nav>

          {step === 1 && (
            <>
              <section className="bg-surface-container-lowest rounded-xl shadow-sm p-lg lg:p-xl border border-outline-variant/30 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-lg">Shipping Address</h2>
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div className="col-span-1">
                <label className="block font-label-md text-label-md text-on-surface-variant mb-xs" htmlFor="first-name">First Name</label>
                <input className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" id="first-name" type="text"/>
              </div>
              <div className="col-span-1">
                <label className="block font-label-md text-label-md text-on-surface-variant mb-xs" htmlFor="last-name">Last Name</label>
                <input className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" id="last-name" type="text"/>
              </div>
              <div className="col-span-1 sm:col-span-2">
                <label className="block font-label-md text-label-md text-on-surface-variant mb-xs" htmlFor="address">Street Address</label>
                <input className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" id="address" type="text"/>
              </div>
              <div className="col-span-1">
                <label className="block font-label-md text-label-md text-on-surface-variant mb-xs" htmlFor="city">City</label>
                <select className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" id="city">
                  <option>Casablanca</option>
                  <option>Marrakech</option>
                  <option>Rabat</option>
                  <option>Fes</option>
                  <option>Tangier</option>
                </select>
              </div>
              <div className="col-span-1">
                <label className="block font-label-md text-label-md text-on-surface-variant mb-xs" htmlFor="postal-code">Postal Code</label>
                <input className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" id="postal-code" type="text"/>
              </div>
              <div className="col-span-1 sm:col-span-2">
                <label className="block font-label-md text-label-md text-on-surface-variant mb-xs" htmlFor="phone">Phone Number</label>
                <div className="flex">
                  <span className="inline-flex items-center px-md rounded-l-lg border border-r-0 border-outline-variant bg-surface-container-high text-on-surface-variant font-label-md text-label-md">+212</span>
                  <input className="flex-1 min-w-0 rounded-none rounded-r-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" id="phone" placeholder="6XX XXXXXX" type="tel"/>
                </div>
              </div>
            </form>
          </section>
          <section className="bg-surface-container-lowest rounded-xl shadow-sm p-lg lg:p-xl border border-outline-variant/30">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-lg">Delivery Method</h2>
            <div className="space-y-md">
              <label className={`relative flex cursor-pointer rounded-lg border ${deliveryMethod === 'standard' ? 'border-primary ring-1 ring-primary bg-primary/5' : 'border-outline-variant bg-surface'} p-md shadow-sm focus:outline-none hover:bg-surface-container-low transition-colors duration-200`}>
                <input checked={deliveryMethod === 'standard'} onChange={() => setDeliveryMethod('standard')} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer border-outline text-primary focus:ring-primary" name="delivery-method" type="radio" value="standard"/>
                <span className="ml-md flex flex-1 flex-col">
                  <span className="flex items-center justify-between">
                    <span className="font-label-md text-label-md font-bold text-on-surface">Standard Delivery</span>
                    <span className="font-label-md text-label-md font-medium text-primary bg-primary-fixed px-sm py-xs rounded-full">Free</span>
                  </span>
                  <span className="mt-1 flex items-center text-on-surface-variant font-body-md text-body-md text-sm">3-5 Business Days</span>
                </span>
              </label>
              <label className={`relative flex cursor-pointer rounded-lg border ${deliveryMethod === 'express' ? 'border-primary ring-1 ring-primary bg-primary/5' : 'border-outline-variant bg-surface'} p-md shadow-sm focus:outline-none hover:bg-surface-container-low transition-colors duration-200`}>
                <input checked={deliveryMethod === 'express'} onChange={() => setDeliveryMethod('express')} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer border-outline text-primary focus:ring-primary" name="delivery-method" type="radio" value="express"/>
                <span className="ml-md flex flex-1 flex-col">
                  <span className="flex items-center justify-between">
                    <span className="font-label-md text-label-md font-bold text-on-surface">Express Delivery</span>
                    <span className="font-label-md text-label-md font-medium text-secondary-container bg-secondary px-sm py-xs rounded-full">45 DH</span>
                  </span>
                  <span className="mt-1 flex items-center text-on-surface-variant font-body-md text-body-md text-sm">Next Business Day</span>
                </span>
              </label>
            </div>
          </section>
          <div className="flex justify-end mt-md">
            <button onClick={() => setStep(2)} className="bg-primary text-on-primary font-label-md text-label-md font-bold py-md px-xl rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-200 shadow-sm flex items-center gap-sm">
              Continue to Payment
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          </>
        )}

        {step === 2 && (
          <section className="bg-surface-container-lowest rounded-xl shadow-sm p-lg lg:p-xl border border-outline-variant/30 animate-in fade-in slide-in-from-right-4">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-lg">Payment Method</h2>
            <div className="space-y-md">
              <label className={`relative flex cursor-pointer rounded-lg border ${paymentMethod === 'cod' ? 'border-primary ring-1 ring-primary bg-primary/5' : 'border-outline-variant bg-surface'} p-md shadow-sm focus:outline-none hover:bg-surface-container-low transition-colors duration-200`}>
                <input checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer border-outline text-primary focus:ring-primary" name="payment-method" type="radio" value="cod"/>
                <span className="ml-md flex flex-1 flex-col">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">local_shipping</span>
                    <span className="font-label-md text-label-md font-bold text-on-surface">Cash on Delivery (COD)</span>
                  </span>
                  <span className="mt-1 text-on-surface-variant font-body-md text-body-md text-sm">Pay when your order arrives at your door.</span>
                </span>
              </label>
              
              <label className={`relative flex cursor-pointer rounded-lg border ${paymentMethod === 'card' ? 'border-primary ring-1 ring-primary bg-primary/5' : 'border-outline-variant bg-surface'} p-md shadow-sm focus:outline-none hover:bg-surface-container-low transition-colors duration-200`}>
                <input checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer border-outline text-primary focus:ring-primary" name="payment-method" type="radio" value="card"/>
                <span className="ml-md flex flex-1 flex-col">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">credit_card</span>
                    <span className="font-label-md text-label-md font-bold text-on-surface">Credit / Debit Card</span>
                  </span>
                  <span className="mt-1 text-on-surface-variant font-body-md text-body-md text-sm">Secure online payment via CMI.</span>
                </span>
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-lg pt-lg border-t border-outline-variant/50 grid grid-cols-2 gap-md animate-in fade-in zoom-in-95">
                <div className="col-span-2">
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Card Number</label>
                  <input className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" placeholder="XXXX XXXX XXXX XXXX" type="text"/>
                </div>
                <div className="col-span-1">
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Expiry Date</label>
                  <input className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" placeholder="MM/YY" type="text"/>
                </div>
                <div className="col-span-1">
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">CVV</label>
                  <input className="w-full rounded-lg border-outline-variant bg-surface px-md py-sm focus:border-primary focus:ring-primary text-on-surface outline-none" placeholder="123" type="text"/>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-xl pt-lg border-t border-outline-variant/30">
              <button onClick={() => setStep(1)} className="text-on-surface-variant font-label-md text-label-md py-md px-lg rounded-lg hover:bg-surface-variant transition-colors duration-200">
                Back to Shipping
              </button>
              <button onClick={handlePlaceOrder} className="bg-primary text-on-primary font-label-md text-label-md font-bold py-md px-xl rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-200 shadow-sm flex items-center gap-sm">
                Confirm Order
                <span className="material-symbols-outlined">verified</span>
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="bg-surface-container-lowest rounded-xl shadow-sm p-xl lg:p-xxl border border-outline-variant/30 text-center animate-in zoom-in-95 fade-in duration-500 flex flex-col items-center">
            <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-lg">
              <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-5xl">check_circle</span>
            </div>
            <h2 className="font-display-md text-3xl font-black text-on-surface mb-sm">Order Confirmed!</h2>
            <p className="text-on-surface-variant font-body-lg mb-xl max-w-md">
              Thank you for your purchase. Your order #ZAM-{Math.floor(Math.random() * 100000)} has been placed successfully. 
              {paymentMethod === 'cod' ? ' You will pay upon delivery.' : ' Your payment has been processed.'}
            </p>
            <button onClick={() => navigate('/')} className="bg-primary text-on-primary font-label-md text-label-md font-bold py-md px-xl rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-200 shadow-md">
              Continue Shopping
            </button>
          </section>
        )}
        </div>
          <div className="lg:col-span-4">
            <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 sticky top-[100px]">
              <div className="p-lg lg:p-xl border-b border-outline-variant/50">
                <h2 className="font-headline-md text-headline-md text-on-surface mb-sm">Order Summary</h2>
                <p className="text-on-surface-variant font-body-md text-body-md text-sm">{cartItems.length} items in cart</p>
              </div>
              <div className="p-lg lg:p-xl space-y-md max-h-[400px] overflow-y-auto">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-start gap-md">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-surface-container-high shrink-0">
                      <img alt={item.title} className="w-full h-full object-cover" src={item.image_url}/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-label-md text-label-md font-medium text-on-surface truncate">{item.title}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded bg-surface-variant flex items-center justify-center">-</button>
                        <span className="text-sm font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded bg-surface-variant flex items-center justify-center">+</button>
                      </div>
                      <p className="font-label-md text-label-md font-bold text-primary mt-xs">{(item.price * item.quantity).toFixed(2)} DH</p>
                    </div>
                  </div>
                ))}
                {cartItems.length === 0 && (
                  <p className="text-center text-on-surface-variant text-sm py-4">Your cart is empty</p>
                )}
              </div>
              <div className="p-lg lg:p-xl bg-surface-container-low rounded-b-xl space-y-sm">
                <div className="flex justify-between text-on-surface-variant font-body-md text-body-md">
                  <span>Subtotal</span>
                  <span>{cartTotal.toFixed(2)} DH</span>
                </div>
                <div className="flex justify-between text-on-surface-variant font-body-md text-body-md">
                  <span>Shipping ({deliveryMethod})</span>
                  <span className="text-primary font-medium">{deliveryCost === 0 ? 'Free' : `${deliveryCost.toFixed(2)} DH`}</span>
                </div>
                <div className="h-px bg-outline-variant/50 my-sm"></div>
                <div className="flex justify-between font-headline-md text-headline-md text-on-surface">
                  <span>Total</span>
                  <span>{finalTotal.toFixed(2)} DH</span>
                </div>
              {step !== 3 && (
                <button onClick={step === 1 ? () => setStep(2) : handlePlaceOrder} className="w-full mt-md bg-secondary text-on-secondary-fixed-variant font-label-md text-label-md font-bold py-md px-lg rounded-lg hover:bg-secondary-container transition-colors duration-200 shadow-sm">
                  {step === 1 ? 'Continue to Payment' : 'Place Order'}
                </button>
              )}
              <div className="mt-lg flex items-center justify-center gap-md text-on-surface-variant">
                <div className="flex flex-col items-center gap-xs">
                  <span className="material-symbols-outlined text-[24px]">shield</span>
                  <span className="text-[10px] uppercase font-bold">Secure</span>
                </div>
                <div className="flex flex-col items-center gap-xs">
                  <span className="material-symbols-outlined text-[24px]">lock</span>
                  <span className="text-[10px] uppercase font-bold">SSL</span>
                </div>
                <div className="flex flex-col items-center gap-xs">
                  <span className="material-symbols-outlined text-[24px]">credit_card</span>
                  <span className="text-[10px] uppercase font-bold">CMI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-surface-container-lowest border-t-4 border-primary w-full py-xl mt-auto">
        <div className="max-w-container-max mx-auto px-lg text-center">
          <p className="font-body-md text-body-md text-on-surface-variant text-sm">© 2024 Zamzam Mall. Crafted with Moroccan Heritage.</p>
        </div>
      </footer>
    </div>
  );
}
