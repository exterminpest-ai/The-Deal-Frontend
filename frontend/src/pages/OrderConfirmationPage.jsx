import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  MessageCircle, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  Building2,
  CreditCard,
  Smartphone,
  Wallet
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const OrderConfirmationPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!order);

  useEffect(() => {
    if (!order && id) {
      const fetchOrder = async () => {
        try {
          const res = await fetch(`/api/orders/${id}`);
          if (res.ok) {
            const data = await res.json();
            setOrder(data);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchOrder();
    }
  }, [id, order]);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center py-20 ${
        isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'
      }`}>
        <div className="w-10 h-10 border-2 border-[#E5B93F] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const orderId = order?.id || id;
  const paymentMethodLabel = 
    order?.paymentMethod === 'easypaisa' ? 'EasyPaisa' :
    order?.paymentMethod === 'jazzcash' ? 'JazzCash' :
    'Debit / Credit Card';

  const whatsappMsg = encodeURIComponent(
    `Hello THE DEAL DISTRICT team, I just placed order #${orderId} for Rs. ${order?.total?.toLocaleString()} via ${paymentMethodLabel}. Please find my order details for express courier dispatch to ${order?.customer?.city}.`
  );

  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${
      isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'
    }`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Celebration Header */}
        <div className={`text-center space-y-3 p-8 sm:p-10 rounded-3xl border shadow-2xl relative overflow-hidden ${
          isLight ? 'bg-white border-gray-200' : 'bg-[#121212] border-[#252525]'
        }`}>
          <div className="w-16 h-16 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="inline-block px-3 py-1 rounded-full bg-[#E5B93F]/10 border border-[#E5B93F]/30 text-[#E5B93F] font-mono text-xs font-bold">
            Order #{orderId}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Order Confirmed! Thank You.
          </h1>

          <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
            We have registered your order in our fulfillment center in Johar Town, Lahore. Your parcel is queued for priority express courier dispatch.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <Link
              to={`/track?orderId=${orderId}`}
              className="w-full sm:w-auto px-6 py-3 bg-[#E5B93F] hover:bg-[#F5CE62] text-black font-extrabold text-xs rounded-xl shadow-gold-glow flex items-center justify-center gap-2 uppercase tracking-wider transition-all"
            >
              <Package className="w-4 h-4 text-black" />
              Track Order Status
            </Link>

            <a
              href={`https://wa.me/923476995731?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 bg-[#1F2E23] hover:bg-[#283D2E] border border-[#25D366]/40 text-[#25D366] font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us Order #{orderId}
            </a>
          </div>
        </div>

        {/* Order Details & Summary Card */}
        {order && (
          <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#141414] border-[#252525]'
          }`}>
            <div className={`flex items-center justify-between border-b pb-4 ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
              <h2 className="text-base font-bold">Order Summary</h2>
              <span className="text-xs text-gray-500">Status: <strong className="text-[#E5B93F] uppercase">{order.status}</strong></span>
            </div>

            {/* Delivery & Payment Method Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className={`p-4 rounded-xl border space-y-1.5 ${
                isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#1A1A1A] border-[#282828]'
              }`}>
                <div className="font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E5B93F]" />
                  Shipping Destination:
                </div>
                <div>{order.customer?.fullName}</div>
                <div className="text-gray-500">{order.customer?.phone}</div>
                <div className="text-gray-500">{order.customer?.address}, {order.customer?.city}</div>
              </div>

              <div className={`p-4 rounded-xl border space-y-1.5 ${
                isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#1A1A1A] border-[#282828]'
              }`}>
                <div className="font-bold flex items-center gap-1.5">
                  {order.paymentMethod === 'jazzcash' && <Smartphone className="w-3.5 h-3.5 text-[#E53935]" />}
                  {order.paymentMethod === 'easypaisa' && <Wallet className="w-3.5 h-3.5 text-[#25D366]" />}
                  {order.paymentMethod === 'card' && <CreditCard className="w-3.5 h-3.5 text-[#E5B93F]" />}
                  <span>Payment Method:</span>
                </div>
                <div className="uppercase font-semibold text-[#E5B93F]">
                  {paymentMethodLabel}
                </div>
                <div>
                  Total Amount: <strong className="text-sm font-bold">Rs. {order.total?.toLocaleString()}</strong>
                </div>

                {order.paymentMethod === 'easypaisa' && (
                  <div className="text-[11px] text-[#25D366] pt-1">
                    Paid via <strong>EasyPaisa Mobile Wallet</strong>
                    {order.transactionRef && <><br />Ref: <strong className="font-mono">{order.transactionRef}</strong></>}
                  </div>
                )}

                {order.paymentMethod === 'jazzcash' && (
                  <div className="text-[11px] text-[#E53935] pt-1">
                    Paid via <strong>JazzCash Mobile Account</strong>
                    {order.transactionRef && <><br />Ref: <strong className="font-mono">{order.transactionRef}</strong></>}
                  </div>
                )}

                {order.paymentMethod === 'card' && (
                  <div className="text-[11px] text-[#E5B93F] pt-1">
                    Paid via <strong>SSL Encrypted Card Gateway</strong>
                    {order.transactionRef && <><br />Ref: <strong className="font-mono">{order.transactionRef}</strong></>}
                  </div>
                )}
              </div>
            </div>

            {/* Ordered Items */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                Items In Parcel ({order.items?.length})
              </h3>
              <div className={`divide-y ${isLight ? 'divide-gray-200' : 'divide-[#222]'}`}>
                {order.items?.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-[11px] text-gray-500">
                        Qty: {item.quantity} {item.selectedColor ? `• ${item.selectedColor}` : ''}
                      </div>
                    </div>
                    <div className="font-bold text-[#E5B93F]">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className={`border-t pt-4 space-y-1.5 text-xs text-gray-500 ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className={isLight ? 'text-gray-900 font-medium' : 'text-white'}>Rs. {order.subtotal?.toLocaleString()}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[#25D366]">
                  <span>Discount:</span>
                  <span>- Rs. {order.discount?.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span>{order.shippingCost === 0 ? 'FREE' : `Rs. ${order.shippingCost}`}</span>
              </div>
              <div className={`flex justify-between text-sm font-black pt-2 border-t ${
                isLight ? 'border-gray-200 text-gray-900' : 'border-[#242424] text-white'
              }`}>
                <span>Total Amount:</span>
                <span className="text-[#E5B93F]">Rs. {order.total?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        <div className="text-center pt-2">
          <Link to="/shop" className="text-xs text-gray-500 hover:text-[#E5B93F] transition-colors">
            ← Continue shopping at THE DEAL DISTRICT
          </Link>
        </div>

      </div>
    </div>
  );
};
