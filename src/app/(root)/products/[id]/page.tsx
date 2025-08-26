import { Card, CollapsibleSection, SizePicker } from "@/components";
import {
  getProduct,
  getProductReviews,
  getRecommendedProducts,
} from "@/lib/actions/product";
import { Heart, ShoppingBag, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id: productId } = await params;

  const data = await getProduct(productId);

  if (!data) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link
          href="/products"
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          Return to products
        </Link>
      </div>
    );
  }

  const { product } = data;
  const reviews = await getProductReviews();
  const recommendedProducts = await getRecommendedProducts();

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-neutral-900 rounded-lg overflow-hidden">
              <Image
                src={data.images[0]?.url || "/placeholder-product.jpg"}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {data.images.slice(1, 5).map((image, index) => (
                <div
                  key={index}
                  className="aspect-square bg-neutral-900 rounded-lg overflow-hidden"
                >
                  <Image
                    src={image.url}
                    alt={`${product.name} view ${index + 2}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-neutral-300 text-lg mb-4">
                {product.description}
              </p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-bold">
                  ${data.variants[0]?.price || 0}
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < 4
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-neutral-600"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-neutral-400">
                    ({reviews.length} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Size Picker */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Select Size</h3>
              <SizePicker />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button className="flex-1 bg-white text-black py-3 px-6 rounded-full font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Add to Bag
              </button>
              <button className="p-3 border border-neutral-700 rounded-full hover:border-neutral-500 transition-colors">
                <Heart className="w-6 h-6" />
              </button>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <CollapsibleSection title="Product Details">
                <div className="space-y-2 text-neutral-300">
                  <p>Brand: {product.brand?.name || "Nike"}</p>
                  <p>Category: {product.category?.name || "Shoes"}</p>
                  <p>Gender: {product.gender?.name || "Unisex"}</p>
                </div>
              </CollapsibleSection>

              <CollapsibleSection title="Shipping & Returns">
                <div className="space-y-2 text-neutral-300">
                  <p>Free shipping on orders over $50</p>
                  <p>30-day returns and exchanges</p>
                  <p>Estimated delivery: 3-5 business days</p>
                </div>
              </CollapsibleSection>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <Suspense fallback={<div>Loading reviews...</div>}>
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>
            <div className="grid gap-6">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="bg-neutral-900 rounded-lg p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-neutral-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-semibold">{review.author}</span>
                  </div>
                  <p className="text-neutral-300">{review.content}</p>
                </div>
              ))}
            </div>
          </div>
        </Suspense>

        {/* Recommended Products */}
        <Suspense fallback={<div>Loading recommendations...</div>}>
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((recProduct) => (
                <Card
                  key={recProduct.id}
                  title={recProduct.title}
                  imageSrc={recProduct.imageUrl}
                  price={recProduct.price || 0}
                  href={`/products/${recProduct.id}`}
                />
              ))}
            </div>
          </div>
        </Suspense>
      </div>
    </div>
  );
}
