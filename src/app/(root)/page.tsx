import { Card } from "@/components";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface AirMaxProduct {
  id: number;
  title: string;
  subtitle: string;
  price: number;
  imageSrc: string;
  badge: { label: string; tone: "red" | "orange" | "green" };
}

const airMaxProducts: AirMaxProduct[] = [
  {
    id: 1,
    title: "Nike Air Force 1 Mid '07",
    subtitle: "Men's Shoes",
    price: 98,
    imageSrc: "/shoes/shoe-1.jpg",
    badge: { label: "Best Seller", tone: "red" as const },
  },
  {
    id: 2,
    title: "Nike Court Vision Low Next Nature",
    subtitle: "Men's Shoes",
    price: 98,
    imageSrc: "/shoes/shoe-2.webp",
    badge: { label: "Extra 20% off", tone: "orange" as const },
  },
  {
    id: 3,
    title: "Nike Dunk Low Retro",
    subtitle: "Men's Shoes",
    price: 98,
    imageSrc: "/shoes/shoe-3.webp",
    badge: { label: "Extra 15% off", tone: "green" as const },
  },
];

interface TrendingProduct {
  id: number;
  title: string;
  imageSrc: string;
  href: string;
}

const trendingProducts: TrendingProduct[] = [
  {
    id: 1,
    title: "Summer Must-Haves: Air Max Dia",
    imageSrc: "/trending-1.png",
    href: "/products/air-max-dia",
  },
  {
    id: 2,
    title: "Air Jordan 11 Retro Low LE",
    imageSrc: "/trending-2.png",
    href: "/products/air-jordan-11",
  },
];

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-950/80 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12 lg:py-20">
            {/* Left Content */}
            <div className="text-left space-y-6">
              <div className="text-caption text-[#e74c3c] font-medium tracking-wider uppercase">
                Bold & Sporty
              </div>
              <h1 className="text-4xl rounded-bl-xl rounded-tr-xl  lg:text-6xl pl-1.5 font-bold bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 opacity-80 leading-tight">
                Style That Moves
                <br />
                With You.
              </h1>
              <p className="text-lg text-light-300 max-w-md">
                Not just style. Not just comfort. Footwear that effortlessly
                moves with your every step.
              </p>
              <Link
                href="/products"
                className="inline-block bg-dark-900 text-light-100 px-6 py-3 mb-4 rounded-full font-medium hover:bg-dark-700 transition-colors"
              >
                Find Your Shoe
              </Link>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-orange-200 rounded-3xl transform rotate-12"></div>
              <div className="relative z -10">
                <Image
                  src="/hero-shoe.png"
                  alt="Nike Air Jordan"
                  width={600}
                  height={400}
                  className="w-full h-auto object-contain"
                  priority
                />
                <div className="absolute top-4 right-4 text-6xl font-bold text-dark-900 opacity-20">
                  AIR
                  <br />
                  JORDAN
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best of Air Max Section */}
      <section className="py-16 bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-8">
            Best of Air Max
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {airMaxProducts.map((product) => (
              <Card
                key={product.id}
                title={product.title}
                subtitle={product.subtitle}
                imageSrc={product.imageSrc}
                price={product.price}
                badge={product.badge}
                href={`/products/${product.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Now Section */}
      <section className="py-16 bg-gray-950/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-light-100 mb-8">
            Trending Now
          </h2>

          {/* React Presto Banner */}
          <div className="mb-8 relative bg-dark-900 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 opacity-80"></div>
            <div className="relative z-10 p-8 lg:p-12 text-white">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                    REACT PRESTO
                  </h3>
                  <p className="text-lg mb-6 opacity-90">
                    With React foam for the most comfortable Presto to date.
                  </p>
                  <Link
                    href="/products/react-presto"
                    className="inline-block bg-white text-dark-900 px-6 py-3 rounded-full font-medium hover:bg-light-200 transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
                <div className="relative">
                  <Image
                    src="/shoes/shoe-4.webp"
                    alt="Nike React Presto"
                    width={400}
                    height={300}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Trending Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {trendingProducts.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[16/9] bg-light-200">
                  <Image
                    src={product.imageSrc}
                    alt={product.title}
                    width={600}
                    height={338}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold bg-dark-900 bg-opacity-70 px-3 py-1 rounded">
                    {product.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nike React Presto Bottom Section */}
      <section className="py-16 bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-orange-400 to-blue-500 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 lg:p-16">
              <div className="text-white">
                <div className="text-caption font-medium tracking-wider uppercase mb-2">
                  Bold & Sporty
                </div>
                <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                  NIKE REACT
                  <br />
                  PRESTO BY YOU
                </h2>
                <p className="text-lg mb-6 opacity-90">
                  Take advantage of brand new, proprietary cushioning technology
                  with a fresh pair of Nike react shoes.
                </p>
                <Link
                  href="/products/react-presto-custom"
                  className="inline-block bg-dark-900 text-white px-6 py-3 rounded-full font-medium hover:bg-dark-700 transition-colors"
                >
                  Shop Now
                </Link>
              </div>
              <div className="relative">
                <Image
                  src="/shoes/shoe-2.webp"
                  alt="Nike React Presto Custom"
                  width={500}
                  height={400}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
