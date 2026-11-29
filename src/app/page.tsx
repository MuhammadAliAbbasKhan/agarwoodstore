"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaEye, FaShoppingCart, FaStar } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#8B6914";
const SECONDARY_COLOR = "#6B4F12";
const ACCENT_COLOR = "#D4A017";
const BG_DARK = "#1A1A1A";
const BG_LIGHT = "#F5F0E8";
const TEXT_DARK = "#2C1810";

// ============================================================================
// CENTRALIZED IMAGE ARRAY - All images come from this single array
// ============================================================================
const imagesArray = {
  // Slider Images
  slider1: "/images/slider-1.jpg",
  slider2: "/images/slider-2.jpg",
  slider3: "/images/slider-3.jpg",
  
  // Scroller Images
  scrollerChips: "/images/scroller-chips.jpg",
  scrollerBracelet: "/images/scroller-bracelet.jpg",
  scrollerOil: "/images/scroller-oil.jpg",
  scrollerIncense: "/images/scroller-incense.jpg",
  scrollerSculpture: "/images/scroller-sculpture.jpg",
  scrollerMala: "/images/scroller-mala.jpg",
  scrollerPowder: "/images/scroller-powder.jpg",
  scrollerTea: "/images/scroller-tea.jpg",
  
  // Product Images
  product1: "/images/product-1.jpg",
  product2: "/images/product-2.jpg",
  product3: "/images/product-3.jpg",
  product4: "/images/product-4.jpg",
  product5: "/images/product-5.jpg",
  product6: "/images/product-6.jpg",
  product7: "/images/product-7.jpg",
  product8: "/images/product-8.jpg",
  product9: "/images/product-9.jpg",
  product10: "/images/product-10.jpg",
  product11: "/images/product-11.jpg",
  product12: "/images/product-12.jpg",
  product13: "/images/product-13.jpg",
  product14: "/images/product-14.jpg",
  product15: "/images/product-15.jpg",
  product16: "/images/product-16.jpg",
  product17: "/images/product-17.jpg",
  product18: "/images/product-18.jpg",
  product19: "/images/product-19.jpg",
  product20: "/images/product-20.jpg",
};

// ============================================================================
// PAGE 1: SLIDER DATA
// ============================================================================
const sliderData = [
  {
    id: 1,
    imageKey: "slider1",
    alt: "Agarwood Product Showcase",
    title: "Premium Agarwood Products",
    subtitle: "Since 1999",
  },
  {
    id: 2,
    imageKey: "slider2",
    alt: "Agarwood Sculpture",
    title: "Exquisite Agarwood Sculptures",
    subtitle: "Handcrafted Masterpieces",
  },
  {
    id: 3,
    imageKey: "slider3",
    alt: "Agarwood Oil",
    title: "Pure Agarwood Oil",
    subtitle: "Premium Quality",
  },
];

// ============================================================================
// PAGE 2: HORIZONTAL SCROLLER DATA
// ============================================================================
const scrollerData = [
  { id: 1, name: "Agarwood Chips", imageKey: "scrollerChips" },
  { id: 2, name: "Agarwood Bracelet", imageKey: "scrollerBracelet" },
  { id: 3, name: "Agarwood Oil", imageKey: "scrollerOil" },
  { id: 4, name: "Agarwood Incense", imageKey: "scrollerIncense" },
  { id: 5, name: "Agarwood Sculpture", imageKey: "scrollerSculpture" },
  { id: 6, name: "Agarwood Mala", imageKey: "scrollerMala" },
  { id: 7, name: "Agarwood Powder", imageKey: "scrollerPowder" },
  { id: 8, name: "Agarwood Tea", imageKey: "scrollerTea" },
];

// ============================================================================
// PAGE 3: PRODUCT GRID DATA (5-6 rows of 3 images each)
// ============================================================================
const productsData = [
  { id: 1, name: "Agarwood sculpture forest pontianak kalimantan", price: "USD 900.00", imageKey: "product1", category: "Sculpture" },
  { id: 2, name: "Agarwood brun chip merauke asgon grade AB", price: "USD 550.00", imageKey: "product2", category: "Chip" },
  { id: 3, name: "Agarwood sculpture kwan im forest kupang grade super", price: "USD 900.00", imageKey: "product3", category: "Sculpture" },
  { id: 4, name: "Agarwood brun chip malinau kalimantan AB super", price: "USD 850.00", imageKey: "product4", category: "Chip" },
  { id: 5, name: "Agarwood malinau kalimantan grade sinking underwater", price: "USD 6,500.00", imageKey: "product5", category: "Chip" },
  { id: 6, name: "Agarwood ambon grade super", price: "USD 1,800.00", imageKey: "product6", category: "Chip" },
  { id: 7, name: "Agarwood ambon grade double super", price: "USD 2,800.00", imageKey: "product7", category: "Chip" },
  { id: 8, name: "Agarwood pontianak kalimantan grade double super", price: "USD 3,600.00", imageKey: "product8", category: "Chip" },
  { id: 9, name: "Agarwood Incense Stick 4", price: "USD 45.00", imageKey: "product9", category: "Incense" },
  { id: 10, name: "Agarwood Ring Pontianak Kalimantan Grade No Sink", price: "USD 100.00", imageKey: "product10", category: "Jewelry" },
  { id: 11, name: "Agarwood Bracelet Sulawesi 3", price: "USD 250.00", imageKey: "product11", category: "Bracelet" },
  { id: 12, name: "Agarwood Bracelet Tiger Gorontalo 2", price: "USD 300.00", imageKey: "product12", category: "Bracelet" },
  { id: 13, name: "Agarwood Incense Cone Merauke", price: "USD 350.00", imageKey: "product13", category: "Incense" },
  { id: 14, name: "Agarwood Mala 108 Type Ring Abstact Sorong", price: "USD 750.00", imageKey: "product14", category: "Mala" },
  { id: 15, name: "Agarwood Bracelet Sorong 6", price: "USD 300.00", imageKey: "product15", category: "Bracelet" },
  { id: 16, name: "Agarwood Incense Cone Pure Kalimantan", price: "USD 350.00", imageKey: "product16", category: "Incense" },
  { id: 17, name: "Agarwood Burn Chip Ambon Grade Super", price: "USD 1,800.00", imageKey: "product17", category: "Chip" },
  { id: 18, name: "Agarwood Bracelet Tiger Gorontalo",价格: "USD 300.00", imageKey: "product18", category: "Bracelet" },
  { id: 19, name: "Agarwood Big Decoration Ambon Double Super", price: "USD 2,300.00", imageKey: "product19", category: "Decoration" },
  { id: 20, name: "Agarwood Ring Pontianak Kalimantan Grade Sink", price: "USD 150.00", imageKey: "product20", category: "Jewelry" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-play slider
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % sliderData.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  // Infinite scroll animation
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const scrollWidth = scrollContainer.scrollWidth;
    let scrollPosition = 0;

    const autoScroll = setInterval(() => {
      scrollPosition += 1;
      if (scrollPosition >= scrollWidth / 2) {
        scrollPosition = 0;
      }
      if (scrollContainer) {
        scrollContainer.scrollLeft = scrollPosition;
      }
    }, 30);

    return () => clearInterval(autoScroll);
  }, []);

  const handleProductClick = (productId: number) => {
    window.location.href = `/product/${productId}`;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      
      {/* ===== PAGE 1: SLIDER SECTION ===== */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        {sliderData.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="relative w-full h-full">
              <Image
                src={imagesArray[slide.imageKey as keyof typeof imagesArray]}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
            
            {/* Content */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-8">
              <h2 className="text-xl md:text-2xl tracking-wider mb-4">WELCOME TO AGARWOODSTORE</h2>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">{slide.title}</h1>
              <p className="text-2xl md:text-3xl font-light">{slide.subtitle}</p>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition"
        >
          <FaChevronLeft className="text-white text-2xl" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition"
        >
          <FaChevronRight className="text-white text-2xl" />
        </button>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {sliderData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index ? "w-8 bg-[#D4A017]" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ===== PAGE 2: HORIZONTAL MOVING SCROLLER ===== */}
      <section className="py-16 overflow-hidden" style={{ backgroundColor: BG_DARK }}>
        <div className="px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-white">Premium Agarwood Products</h2>
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-8 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* Double the items for seamless loop */}
            {[...scrollerData, ...scrollerData].map((item, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-64 bg-[#2A2A2A] rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div className="h-64 w-full relative">
                  <Image
                    src={imagesArray[item.imageKey as keyof typeof imagesArray]}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-white font-semibold text-lg">{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: PRODUCT GRID - 3 per row ===== */}
      <section className="py-20 px-6 md:px-12" style={{ backgroundColor: BG_LIGHT }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6" style={{ color: PRIMARY_COLOR }}>
            Limited & Best Seller Product
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover our finest collection of premium Agarwood products, carefully selected for quality and authenticity.
          </p>
          
          {/* Products Grid - 3 per row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsData.map((product) => (
              <div
                key={product.id}
                className="group relative bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                onClick={() => handleProductClick(product.id)}
              >
                {/* Image Container with Black Overlay */}
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={imagesArray[product.imageKey as keyof typeof imagesArray]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Black Overlay - vanishes on hover */}
                  <div className="absolute inset-0 bg-black/50 transition-opacity duration-300 group-hover:opacity-0"></div>
                  
                  {/* Content that appears on hover */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button className="bg-[#D4A017] text-white px-6 py-2 rounded-full font-semibold flex items-center gap-2 mb-3 hover:bg-[#B8860B] transition">
                      <FaEye /> View Detail
                    </button>
                    <button className="border-2 border-white text-white px-6 py-2 rounded-full font-semibold flex items-center gap-2 hover:bg-white hover:text-black transition">
                      <FaShoppingCart /> Add to Cart
                    </button>
                  </div>
                </div>
                
                {/* Product Info */}
                <div className="p-5">
                  <h3 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-2 min-h-[56px]">
                    {product.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>
                      {product.price}
                    </p>
                    <button 
                      className="text-gray-400 hover:text-[#D4A017] transition"
                      onClick={(e) => { e.stopPropagation(); handleProductClick(product.id); }}
                    >
                      Detail →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}