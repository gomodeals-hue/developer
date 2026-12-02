import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Eye, Check, Star, Scale, Zap, Truck, Minus, Plus, Trash2 } from 'lucide-react';
import gsap from 'gsap';
import { animate } from 'animejs';
import lottie from 'lottie-web';
import addToCartAnimationData from '../../assets/addToCartAnimation.json';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import { useLiveStock } from '../../hooks/useRealtime';
import QuickViewModal from './QuickViewModal';
import { getProductImage } from '../../utils/productImages';

const ProductCard = ({ product }) => {
  const { 
    cart = [],
    addToCart, 
    updateQuantity,
    removeFromCart, 
    toggleWishlist, 
    isInWishlist, 
    isInCart, 
    addToCompare, 
    compareItems, 
    formatPrice, 
    setCartDrawerOpen,
    t, 
    translateRecipient, 
    translateOccasion 
  } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const productId = product.product_id || product.id;
  const image = getProductImage(product);
  const liveStock = useLiveStock(product.stock_quantity !== undefined ? Number(product.stock_quantity) : 25, productId);

  const discountPercent = Number(product.mrp) > Number(product.price)
    ? Math.round(((Number(product.mrp) - Number(product.price)) / Number(product.mrp)) * 100)
    : 0;

  // Real-time cart quantity for this product (string-safe ID comparison)
  const cartItem = cart?.find(item => 
    (item.id == productId || item.product_id == productId || String(item.id) === String(productId) || String(item.product_id) === String(productId))
  );
  const cartQty = cartItem?.quantity || 0;

  // animPhase: 'idle' | 'expanding' | 'playing' | 'settling'
  const [animPhase, setAnimPhase] = useState('idle');
  const lottieContainerRef = useRef(null);
  const animInstanceRef = useRef(null);

  const isAnimating = animPhase !== 'idle';

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (liveStock <= 0 || isAnimating) return;
    setAnimPhase('expanding');
    addToCart({ ...product, stock_quantity: liveStock }, 1);
  };

  const handleIncrement = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartQty >= liveStock) return;
    if (qtyNumRef.current) {
      animate(qtyNumRef.current, {
        scale: [0.8, 1.25, 1],
        duration: 260,
        ease: 'outBack'
      });
    }
    updateQuantity(productId, cartQty + 1);
  };

  const handleDecrement = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartQty <= 1) return;
    if (qtyNumRef.current) {
      animate(qtyNumRef.current, {
        scale: [0.8, 1.25, 1],
        duration: 260,
        ease: 'outBack'
      });
    }
    updateQuantity(productId, cartQty - 1);
  };

  useEffect(() => {
    if (animPhase === 'expanding') {
      // Step 1: Smooth expand animation of the button pill & price fade out
      const playTimer = setTimeout(() => {
        setAnimPhase('playing');
      }, 300);

      return () => clearTimeout(playTimer);
    }

    if (animPhase === 'playing') {
      // Step 2: Play the single-shot added to cart animation inside the expanded button
      if (lottieContainerRef.current) {
        lottieContainerRef.current.innerHTML = '';
        const anim = lottie.loadAnimation({
          container: lottieContainerRef.current,
          renderer: 'svg',
          loop: false,
          autoplay: true,
          animationData: addToCartAnimationData,
          rendererSettings: {
            preserveAspectRatio: 'xMidYMid meet'
          }
        });

        anim.setSpeed(1.25);
        animInstanceRef.current = anim;
      }

      // Drive-off completes at ~1350ms
      const finishAnimTimer = setTimeout(() => {
        setAnimPhase('settling');
      }, 1350);

      return () => {
        clearTimeout(finishAnimTimer);
        if (animInstanceRef.current) {
          animInstanceRef.current.destroy();
          animInstanceRef.current = null;
        }
      };
    }

    if (animPhase === 'settling') {
      // Step 3: Button morphs into stepper / normal and price smoothly fades in
      const settleTimer = setTimeout(() => {
        setAnimPhase('idle');
      }, 350);

      return () => clearTimeout(settleTimer);
    }
  }, [animPhase]);

  const wishlistBtnRef = useRef(null);
  const qtyNumRef = useRef(null);

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    if (wishlistBtnRef.current) {
      animate(wishlistBtnRef.current, {
        scale: [1, 1.45, 0.88, 1.15, 1],
        rotate: [-14, 14, -6, 0],
        duration: 520,
        ease: 'outElastic(1, .6)'
      });
    }
    toggleWishlist(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  const isInCompare = React.useMemo(() => {
    return compareItems?.some(item => (item.product_id || item.id) === productId);
  }, [compareItems, productId]);

  const isOutOfStock = liveStock <= 0;
  const isLowStock = liveStock > 0 && liveStock <= 5;
  const imgContainerRef = useRef(null);

  const handleCardClick = (e) => {
    // If the click is inside buttons, interactive steppers or quick-view controls, skip card navigation
    if (e.target.closest('button') || e.target.closest('.no-card-nav')) {
      return;
    }

    // Capture the exact bounding rectangle of the image holder in viewport coordinates
    const rect = imgContainerRef.current?.getBoundingClientRect();
    const sourceImgRect = rect ? {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      borderRadius: 16
    } : null;

    if (imgContainerRef.current) {
      gsap.to(imgContainerRef.current, {
        scale: 0.965,
        duration: 0.1,
        ease: 'power2.inOut',
        onComplete: () => {
          navigate(`/product/${productId}`, {
            state: {
              previewProduct: product,
              previewImage: image,
              sourceImgRect
            }
          });
        }
      });
    } else {
      navigate(`/product/${productId}`, {
        state: {
          previewProduct: product,
          previewImage: image,
          sourceImgRect
        }
      });
    }
  };

  return (
    <>
      <motion.div 
        onClick={handleCardClick}
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
        whileTap={{ scale: 0.985 }}
        className="group flex flex-col bg-white border border-stone-200/90 hover:border-orange-200 rounded-2xl p-2.5 sm:p-3.5 shadow-xs hover:shadow-md transition-all duration-200 ease-out cursor-pointer h-full relative overflow-hidden"
      >
        
        {/* Image Container with Top Badges & Actions - Consistent Uniform Aspect Ratio */}
        <div 
          ref={imgContainerRef}
          className="relative aspect-square w-full overflow-hidden bg-[#faf6f0] rounded-xl mb-2.5 sm:mb-3 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-50/40 transition-colors"
        >
          <div className="w-full h-full block overflow-hidden">
            <img
              src={image}
              alt={t(product.name || product.title)}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = getProductImage(product);
              }}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>

          {/* Top-Left Minimalist Badge with Live Stock */}
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
            {discountPercent > 0 ? (
              <span className="bg-orange-600 text-white font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md shadow-xs">
                {`${discountPercent}% OFF`}
              </span>
            ) : product.badge ? (
              <span className="bg-stone-900 text-white font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md shadow-2xs">
                {product.badge}
              </span>
            ) : null}
            {isLowStock && (
              <span className="bg-[#f76e28] text-white font-bold text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
                <Zap size={9} className="shrink-0" />
                <span>Only {liveStock} Left</span>
              </span>
            )}
            {isOutOfStock && (
              <span className="bg-stone-800 text-white font-bold text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-md shadow-xs">
                Sold Out
              </span>
            )}
          </div>

          {/* Top-Right Wishlist Button */}
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-20">
            <button 
              ref={wishlistBtnRef}
              onClick={handleToggleWishlist}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200 border shadow-xs hover:scale-110 active:scale-95 cursor-pointer group/wish ${
                isInWishlist(productId) 
                  ? 'bg-rose-50 text-rose-600 border-rose-200 fill-rose-600' 
                  : 'bg-white/95 text-stone-600 border-stone-200/80 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50'
              }`}
              title={isInWishlist(productId) ? t("remove_from_wishlist") : t("add_to_wishlist")}
            >
              <Heart 
                size={13} 
                className={`transition-all duration-200 ${
                  isInWishlist(productId) 
                    ? "fill-rose-500 text-rose-500" 
                    : "group-hover:text-rose-500 group-hover:scale-105"
                }`} 
              />
            </button>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="flex flex-col flex-grow justify-between px-0.5">
          <div>
            {/* Category / Department Tag */}
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider block truncate mb-0.5 sm:mb-1">
              {t(product.category || product.brand || 'GoMo Curated')}
            </span>

            {/* Clean Bold Title clamped to 2 lines */}
            <h3 className="font-bold text-xs sm:text-[14.5px] text-stone-950 leading-snug line-clamp-2 min-h-[34px] sm:min-h-[42px] group-hover:text-[#f76e28] transition-colors">
              <span>{t(product.name || product.title)}</span>
            </h3>

            {/* Rating & Delivery Row */}
            <div className="flex items-center gap-1.5 sm:gap-2 mt-1 sm:mt-1.5 text-[10px] sm:text-[11px]">
              <div className="flex items-center gap-0.5 sm:gap-1 text-amber-500 font-bold">
                <Star size={10} className="fill-amber-400 text-amber-400 sm:w-[11px] sm:h-[11px]" />
                <span className="text-stone-700">{Number(product.rating || 4.5).toFixed(1)}</span>
              </div>
              <span className="h-2.5 w-px bg-stone-200" />
              <span className="text-[9.5px] sm:text-[10.5px] text-stone-500 font-medium truncate">Fast delivery</span>
            </div>
          </div>

          {/* Bottom Row: Price & Tactile In-Place Expanding Cart Button */}
          <div className="pt-2.5 sm:pt-3 mt-2 sm:mt-2.5 border-t border-stone-100 flex items-center justify-between gap-1.5 sm:gap-2 shrink-0 relative min-h-[40px] sm:min-h-[44px]">
            {/* Price section - smoothly fades out when button expands, and glides back in after animation */}
            <div 
              style={{
                transition: 'opacity 300ms cubic-bezier(0.4, 0, 0.2, 1), transform 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                opacity: (animPhase === 'expanding' || animPhase === 'playing') ? 0 : 1,
                transform: (animPhase === 'expanding' || animPhase === 'playing') ? 'translateX(-10px)' : 'translateX(0px)',
                pointerEvents: (animPhase === 'expanding' || animPhase === 'playing') ? 'none' : 'auto'
              }}
              className="flex flex-col text-left min-w-0 select-none"
            >
              {discountPercent > 0 && product.mrp && Number(product.mrp) > Number(product.price) && (
                <span className="text-[9.5px] sm:text-[10.5px] text-stone-400 line-through leading-none font-medium truncate">
                  {formatPrice(product.mrp)}
                </span>
              )}
              <span className="text-sm sm:text-lg font-black text-stone-950 leading-tight mt-0.5 truncate">
                {formatPrice(product.price)}
              </span>
            </div>

            {/* Action Area: Positioned strictly on the right, expands in-place */}
            <div className="relative flex items-center justify-end shrink-0 max-w-full">
              {isAnimating ? (
                /* Expanding Pill Button positioned right at the button location */
                <div 
                  style={{
                    transition: 'width 320ms cubic-bezier(0.34, 1.25, 0.64, 1)',
                    width: (animPhase === 'expanding' || animPhase === 'playing') ? '132px' : (cartQty > 0 ? '84px' : '36px'),
                    height: '36px'
                  }}
                  className="relative flex items-center justify-center rounded-full bg-stone-950 shadow-md shadow-stone-950/20 overflow-hidden max-w-full"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                >
                  {/* Smooth fade-in & expand indicator */}
                  <div 
                    style={{
                      transition: 'opacity 200ms ease',
                      opacity: animPhase === 'expanding' ? 1 : 0
                    }}
                    className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-black tracking-wider uppercase pointer-events-none select-none"
                  >
                    <span className="animate-pulse">Adding...</span>
                  </div>

                  {/* Single-shot Lottie Added-to-Cart Animation within button */}
                  <div 
                    ref={lottieContainerRef}
                    style={{
                      transition: 'opacity 220ms ease',
                      opacity: animPhase === 'playing' ? 1 : 0
                    }}
                    className="w-[132px] h-[36px] flex items-center justify-center select-none overflow-hidden"
                  />
                </div>
              ) : cartQty > 0 ? (
                /* Stepper: - 1 + to add multiple products (Lighter, Vibrant Logo Orange) */
                <div 
                  style={{
                    background: 'linear-gradient(135deg, #f76e28 0%, #de5713 100%)',
                    borderColor: '#f9975b',
                    boxShadow: '0 4px 14px rgba(247, 110, 40, 0.28)'
                  }}
                  className="h-8 sm:h-10 rounded-full text-white flex items-center px-0.5 sm:px-1 border transition-all duration-300 animate-in fade-in zoom-in-90"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                >
                  <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={cartQty <= 1}
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
                      cartQty <= 1
                        ? 'opacity-40 cursor-not-allowed text-white/50'
                        : 'text-white/90 hover:text-white hover:bg-black/15 active:scale-90 cursor-pointer'
                    }`}
                    title={cartQty <= 1 ? "Minimum quantity is 1" : "Decrease quantity"}
                  >
                    <Minus size={12} strokeWidth={2.5} />
                  </button>
                  <span ref={qtyNumRef} className="px-1.5 sm:px-2 font-black text-xs sm:text-sm text-white min-w-[16px] sm:min-w-[20px] text-center select-none tabular-nums inline-block">
                    {cartQty}
                  </span>
                  <button
                    type="button"
                    onClick={handleIncrement}
                    disabled={cartQty >= liveStock}
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      cartQty >= liveStock 
                        ? 'opacity-40 cursor-not-allowed text-white/50' 
                        : 'text-white/90 hover:text-white hover:bg-black/15 active:scale-90'
                    }`}
                    title={cartQty >= liveStock ? "Max stock reached" : "Increase quantity"}
                  >
                    <Plus size={12} strokeWidth={2.5} />
                  </button>
                </div>
              ) : (
                /* Circular Add to Cart Button */
                <button 
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center cursor-pointer shadow-xs active:scale-90 transition-all duration-300 ease-out animate-in fade-in zoom-in-90 ${
                    isOutOfStock
                      ? 'bg-stone-100 text-stone-300 border border-stone-200 cursor-not-allowed shadow-none'
                      : 'bg-stone-950 text-white hover:bg-[#f76e28] hover:shadow-orange-500/25'
                  }`}
                  title={isOutOfStock ? "Out of Stock" : "Add to Cart"}
                >
                  <ShoppingBag size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      <QuickViewModal 
        product={product} 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
      />
    </>
  );
};

export default ProductCard;
