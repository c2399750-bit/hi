import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, RefreshCw, ShieldCheck } from "lucide-react";
import jacketImg from "@/assets/product-jacket.jpg";
import sneakersImg from "@/assets/product-sneakers.jpg";
import hoodieImg from "@/assets/product-hoodie.jpg";
import tshirtImg from "@/assets/product-tshirt.jpg";
import tshirt2Img from "@/assets/product-tshirt2.jpg";
import joggersImg from "@/assets/product-joggers.jpg";
import accessoriesImg from "@/assets/product-accessories.jpg";

const products = [
  {
    id: "1",
    name: "Urban Bomber Jacket",
    price: 129.99,
    category: "Outerwear",
    image: jacketImg,
    isNew: true,
  },
  {
    id: "2",
    name: "Street Runner Sneakers",
    price: 89.99,
    category: "Footwear",
    image: sneakersImg,
    isNew: true,
  },
  {
    id: "3",
    name: "Essential Oversized Hoodie",
    price: 59.99,
    category: "Hoodies",
    image: hoodieImg,
  },
  {
    id: "4",
    name: "Graphic Print Tee",
    price: 34.99,
    category: "T-Shirts",
    image: tshirtImg,
  },
  {
    id: "5",
    name: "Vintage Wash Tee",
    price: 29.99,
    category: "T-Shirts",
    image: tshirt2Img,
  },
  {
    id: "6",
    name: "Tech Fleece Joggers",
    price: 64.99,
    category: "Pants",
    image: joggersImg,
  },
  {
    id: "7",
    name: "Street Accessories Set",
    price: 45.99,
    category: "Accessories",
    image: accessoriesImg,
  },
  {
    id: "8",
    name: "Everyday Cargo Pants",
    price: 79.99,
    category: "Pants",
    image: "@/assets/product-pants.jpg",
  }
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <Hero />

      {/* Features Banner */}
      <div className="bg-primary text-white py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <Truck className="h-8 w-8 text-white/80" />
            <div>
              <h4 className="font-bold text-lg">Free Shipping</h4>
              <p className="text-white/60 text-sm">On all orders over $100</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <RefreshCw className="h-8 w-8 text-white/80" />
            <div>
              <h4 className="font-bold text-lg">Easy Returns</h4>
              <p className="text-white/60 text-sm">30-day money back guarantee</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <ShieldCheck className="h-8 w-8 text-white/80" />
            <div>
              <h4 className="font-bold text-lg">Secure Payment</h4>
              <p className="text-white/60 text-sm">100% secure checkout</p>
            </div>
          </div>
        </div>
      </div>

      {/* New Arrivals Section */}
      <section id="new-arrivals" className="py-20 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-4 text-primary">New Arrivals</h2>
            <p className="text-muted-foreground max-w-md">
              Fresh drops for the season. Be the first to rock our latest styles.
            </p>
          </div>
          <Button variant="outline" className="border-primary/20 hover:bg-primary/5 rounded-none group">
            View All <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Trending / Categories Section */}
      <section id="trending" className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4 text-primary">Trending Styles</h2>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              {["all", "hoodies", "t-shirts", "pants"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 text-sm font-medium transition-all duration-300 border-b-2 ${
                    activeTab === tab 
                      ? "border-primary text-primary" 
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  } uppercase tracking-widest`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {products
              .filter(p => activeTab === "all" || p.category.toLowerCase().includes(activeTab))
              .map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558769132-cb1f1b632943?q=80&w=2874&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="container mx-auto px-4 relative z-10 max-w-2xl">
          <h2 className="text-4xl font-serif font-bold mb-6">Join the Movement</h2>
          <p className="text-white/80 mb-8 text-lg">
            Subscribe to our newsletter for exclusive drops, early access to sales, and style inspiration.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-none px-8 font-bold">
              SUBSCRIBE
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">FASHION<span className="text-primary">.</span></h3>
            <p className="text-muted-foreground">
              Redefining streetwear for the modern generation. Quality, style, and attitude in every stitch.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-primary uppercase tracking-widest text-sm">Shop</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sale</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-primary uppercase tracking-widest text-sm">Support</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-primary uppercase tracking-widest text-sm">Follow Us</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-border text-center text-muted-foreground text-sm">
          © 2024 Fashion Store. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
