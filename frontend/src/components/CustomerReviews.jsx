import React, { useState } from 'react';
import { Star, CheckCircle, MessageSquarePlus, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const CustomerReviews = ({ reviews, onReviewAdded }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('prod-1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProductId,
          customerName: customerName.trim(),
          city: city.trim() || 'Pakistan',
          rating: Number(rating),
          comment: comment.trim()
        })
      });

      if (res.ok) {
        setSubmitStatus('success');
        setCustomerName('');
        setCity('');
        setComment('');
        setTimeout(() => {
          setShowReviewModal(false);
          setSubmitStatus(null);
          if (onReviewAdded) onReviewAdded();
        }, 1500);
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={`py-16 border-b transition-colors duration-300 ${
      isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#0E0E0E] border-[#202020]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-bold text-[#E5B93F] uppercase tracking-widest mb-1 font-mono">
              Real Experiences
            </div>
            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isLight ? 'text-gray-900' : 'text-white'
            }`}>
              Verified Customer Feedback
            </h2>
            <p className={`text-xs mt-1 ${isLight ? 'text-gray-500' : 'text-[#888]'}`}>
              Genuine reviews from customers who purchased through our store.
            </p>
          </div>

          <button
            onClick={() => setShowReviewModal(true)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all self-start sm:self-auto ${
              isLight 
                ? 'bg-white hover:bg-gray-100 text-gray-800 border-gray-300 hover:border-[#E5B93F]' 
                : 'bg-[#1F1F1F] hover:bg-[#282828] text-white border-[#333] hover:border-[#E5B93F]'
            }`}
          >
            <MessageSquarePlus className="w-4 h-4 text-[#E5B93F]" />
            Write a Review
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((rev) => (
            <div
              key={rev.id}
              className={`p-6 rounded-2xl border space-y-3 relative flex flex-col justify-between ${
                isLight 
                  ? 'bg-white border-gray-200 shadow-sm' 
                  : 'bg-[#161616] border-[#262626]'
              }`}
            >
              <div className="space-y-2.5">
                {/* Rating stars & verified badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#E5B93F]">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-[#E5B93F]' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  {rev.verified && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded-full border border-[#25D366]/20">
                      <CheckCircle className="w-3 h-3" /> Verified Buyer
                    </span>
                  )}
                </div>

                {/* Comment */}
                <p className={`text-xs leading-relaxed italic ${isLight ? 'text-gray-700' : 'text-[#CCC]'}`}>
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & City */}
              <div className={`pt-3 border-t flex items-center justify-between text-xs ${
                isLight ? 'border-gray-100 text-gray-500' : 'border-[#222] text-[#888]'
              }`}>
                <div className={`font-semibold ${isLight ? 'text-gray-900' : 'text-white'}`}>
                  {rev.customerName}
                </div>
                <div className="text-[11px] opacity-75">
                  {rev.city && `${rev.city}, `}{rev.date}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className={`w-full max-w-md border rounded-2xl p-6 shadow-2xl relative ${
            isLight ? 'bg-white text-gray-900 border-gray-200' : 'bg-[#161616] text-white border-[#333]'
          }`}>
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-current"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-1">Submit Customer Review</h3>
            <p className="text-xs text-gray-500 mb-4">Share your genuine shopping feedback with fellow shoppers.</p>

            {submitStatus === 'success' ? (
              <div className="p-4 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] text-xs font-semibold text-center">
                Thank you! Your verified review has been submitted successfully.
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Asad Ullah"
                    className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#202020] border-[#333]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">City in Pakistan</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lahore / Karachi / Islamabad"
                    className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#202020] border-[#333]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Rating *</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-6 h-6 ${star <= rating ? 'fill-[#E5B93F] text-[#E5B93F]' : 'text-gray-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Your Honest Review *</label>
                  <textarea
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about the delivery, packaging, and product performance..."
                    className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#202020] border-[#333]'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 bg-[#E5B93F] text-black font-extrabold text-xs rounded-xl hover:bg-[#F5CE62] transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Post Verified Review'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
