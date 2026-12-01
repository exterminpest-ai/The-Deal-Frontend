import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { 
  Package, 
  Search, 
  Truck, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  MapPin, 
  Phone,
  ExternalLink 
} from 'lucide-react';

export const TrackOrderPage = () => {
  const [searchParams] = useSearchParams();
  const initialOrderId = searchParams.get('orderId') || '';

  const [orderIdInput, setOrderIdInput] = useState(initialOrderId);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchOrder = async (queryId) => {
    if (!queryId.trim()) return;
    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(queryId.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setOrder(data);
      } else {
        setError(`No order found with ID "${queryId}". Please verify your order number (e.g. TBF-8921).`);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch tracking details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderId) {
      fetchOrder(initialOrderId);
    }
  }, [initialOrderId]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchOrder(orderIdInput);
  };

  // Status mapping stages
  const stages = [
    { key: 'pending', label: 'Order Placed', desc: 'Received in system' },
    { key: 'confirmed', label: 'Order Confirmed', desc: 'Verified by call/WA' },
    { key: 'processing', label: 'Packing & QA', desc: 'Quality inspection' },
    { key: 'shipped', label: 'Dispatched via Courier', desc: 'In transit to city' },
    { key: 'delivered', label: 'Delivered', desc: 'Received by customer' },
  ];

  const getStageIndex = (status) => {
    switch (status) {
      case 'pending': return 0;
      case 'confirmed': return 1;
      case 'processing': return 2;
      case 'shipped': return 3;
      case 'delivered': return 4;
      case 'cancelled': return -1;
      default: return 0;
    }
  };

  const currentStageIndex = order ? getStageIndex(order.status) : 0;

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12 text-white">
      <SEO 
        title="Track Your Order Live | THE DEAL DISTRICT"
        description="Check real-time delivery status of your order with THE DEAL DISTRICT using your Order ID (TDD-XXXX) or phone number."
        canonical="https://thedealdistrict.pk/track"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E5B93F]/10 text-[#E5B93F] border border-[#E5B93F]/30 flex items-center justify-center mx-auto shadow-gold-glow">
            <Package className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Track Your Order
          </h1>
          <p className="text-xs text-[#888] max-w-md mx-auto">
            Enter your unique Order ID (received upon checkout or in SMS/WhatsApp) to view live fulfillment and courier dispatch status.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2 pt-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Enter Order ID (e.g. TBF-8921)"
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value.toUpperCase())}
                className="w-full bg-[#161616] border border-[#333] rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-[#666] focus:outline-none focus:border-[#E5B93F] font-mono uppercase"
              />
              <Search className="w-4 h-4 text-[#777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              disabled={loading || !orderIdInput.trim()}
              className="px-6 py-3 bg-[#E5B93F] hover:bg-[#F5CE62] text-black font-extrabold text-xs rounded-xl shadow-gold-glow transition-all uppercase tracking-wider disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Track'}
            </button>
          </form>

          {error && (
            <div className="p-3.5 max-w-md mx-auto rounded-xl bg-[#E53935]/15 border border-[#E53935]/30 text-[#E53935] text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Live Tracking Result */}
        {order && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#141414] border border-[#252525] space-y-8 animate-fadeIn">
            
            {/* Top Overview */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-6">
              <div>
                <div className="text-xs text-[#888] font-mono">ORDER IDENTIFIER</div>
                <h2 className="text-2xl font-black text-white">{order.id}</h2>
                <div className="text-xs text-[#AAA] mt-0.5">
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs text-[#888]">CURRENT STATUS</div>
                  <div className="text-base font-extrabold text-[#E5B93F] uppercase tracking-wide">
                    {order.status}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#1E1E1E] border border-[#333]">
                  <Truck className="w-6 h-6 text-[#E5B93F]" />
                </div>
              </div>
            </div>

            {/* Visual Timeline Pipeline */}
            <div>
              <h3 className="text-xs font-bold text-[#888] uppercase tracking-wider font-mono mb-4">
                Shipment Progress
              </h3>

              {order.status === 'cancelled' ? (
                <div className="p-4 rounded-xl bg-[#E53935]/15 border border-[#E53935]/30 text-[#E53935] text-xs font-semibold">
                  This order was cancelled. If you believe this was in error, please contact our support team.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 relative">
                  {stages.map((stage, idx) => {
                    const isDone = idx <= currentStageIndex;
                    const isCurrent = idx === currentStageIndex;

                    return (
                      <div
                        key={stage.key}
                        className={`p-4 rounded-2xl border transition-all ${
                          isCurrent
                            ? 'bg-[#1F1F1F] border-[#E5B93F] shadow-gold-glow'
                            : isDone
                              ? 'bg-[#171717] border-[#25D366]/40'
                              : 'bg-[#111111] border-[#222] opacity-40'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            isDone ? 'bg-[#25D366] text-black' : 'bg-[#333] text-[#888]'
                          }`}>
                            {idx + 1}
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#888]">
                            Step {idx + 1}
                          </span>
                        </div>
                        <div className={`text-xs font-bold ${isCurrent ? 'text-[#E5B93F]' : isDone ? 'text-white' : 'text-[#777]'}`}>
                          {stage.label}
                        </div>
                        <div className="text-[10px] text-[#888] mt-0.5">
                          {stage.desc}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Courier Tracking Number if Available */}
            {order.trackingNumber && (
              <div className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-[#888]">Courier Airway Bill (AWB) / Tracking #:</span>
                  <div className="text-white font-mono font-bold text-sm">{order.trackingNumber}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E5B93F]/15 text-[#E5B93F] font-semibold text-[11px] border border-[#E5B93F]/30">
                  TCS / Leopards Active Parcel
                </span>
              </div>
            )}

            {/* Order Items & Destination Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#222] text-xs">
              <div className="space-y-2">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E5B93F]" />
                  Delivery Address:
                </div>
                <div className="text-[#CCC]">{order.customer?.fullName} ({order.customer?.phone})</div>
                <div className="text-[#888]">{order.customer?.address}, {order.customer?.city}</div>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-white">Items in Parcel:</div>
                <div className="space-y-1">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex justify-between text-[#AAA]">
                      <span>{item.quantity}x {item.name}</span>
                      <span className="text-white font-semibold">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
