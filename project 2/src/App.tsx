import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Search, Filter, Heart, Star, Mail, Phone, MapPin, Award, Truck, Shield, Users, ArrowRight, CheckCircle, MessageCircle } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'sculpture' | 'furniture';
  description: string;
  inStock: boolean;
  featured: boolean;
  materials: string[];
  dimensions: string;
  weight: string;
  customizable: boolean;
  leadTime: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Industrial Coffee Table",
    price: 850,
    image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg",
    category: "furniture",
    description: "Handcrafted from recycled steel with reclaimed wood top",
    inStock: true,
    featured: true,
    materials: ["Recycled Steel", "Reclaimed Oak"],
    dimensions: "48\" L x 24\" W x 18\" H",
    weight: "85 lbs",
    customizable: true,
    leadTime: "3-4 weeks"
  },
  {
    id: 2,
    name: "Abstract Steel Sculpture",
    price: 1200,
    image: "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg",
    category: "sculpture",
    description: "Unique piece created from industrial waste materials",
    inStock: true,
    featured: true,
    materials: ["Industrial Steel Waste", "Weathering Steel"],
    dimensions: "36\" H x 24\" W x 12\" D",
    weight: "120 lbs",
    customizable: false,
    leadTime: "2-3 weeks"
  },
  {
    id: 3,
    name: "Modern Dining Table",
    price: 1450,
    image: "https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg",
    category: "furniture",
    description: "Sustainable steel frame with custom dimensions available",
    inStock: true,
    featured: false,
    materials: ["Recycled Steel", "Reclaimed Wood"],
    dimensions: "72\" L x 36\" W x 30\" H",
    weight: "150 lbs",
    customizable: true,
    leadTime: "4-6 weeks"
  },
  {
    id: 4,
    name: "Garden Art Installation",
    price: 2200,
    image: "https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg",
    category: "sculpture",
    description: "Weather-resistant outdoor sculpture from recycled materials",
    inStock: false,
    featured: true,
    materials: ["Weathering Steel", "Recycled Copper"],
    dimensions: "8' H x 4' W x 3' D",
    weight: "300 lbs",
    customizable: true,
    leadTime: "8-10 weeks"
  },
  {
    id: 5,
    name: "Industrial Bookshelf",
    price: 680,
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
    category: "furniture",
    description: "Multi-level steel frame with adjustable shelving",
    inStock: true,
    featured: false,
    materials: ["Recycled Steel", "Powder Coating"],
    dimensions: "72\" H x 36\" W x 12\" D",
    weight: "95 lbs",
    customizable: true,
    leadTime: "2-3 weeks"
  },
  {
    id: 6,
    name: "Kinetic Wind Sculpture",
    price: 1800,
    image: "https://images.pexels.com/photos/1906658/pexels-photo-1906658.jpeg",
    category: "sculpture",
    description: "Interactive piece that moves with wind currents",
    inStock: true,
    featured: true,
    materials: ["Stainless Steel", "Recycled Aluminum"],
    dimensions: "6' H x 3' W x 3' D",
    weight: "180 lbs",
    customizable: false,
    leadTime: "6-8 weeks"
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'products' | 'about' | 'contact'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'sculpture' | 'furniture'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (productId: number) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProducts = products.filter(product => product.featured);

  const Navigation = () => (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">Muth Studio</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`font-medium transition-colors ${currentPage === 'home' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('products')}
              className={`font-medium transition-colors ${currentPage === 'products' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
            >
              Collection
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className={`font-medium transition-colors ${currentPage === 'about' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
            >
              About
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`font-medium transition-colors ${currentPage === 'contact' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
            >
              Contact
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowCart(!showCart)}
              className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors"
            >
              <ShoppingCart size={24} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col space-y-4">
              <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="text-left font-medium text-gray-600">Home</button>
              <button onClick={() => { setCurrentPage('products'); setMobileMenuOpen(false); }} className="text-left font-medium text-gray-600">Collection</button>
              <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="text-left font-medium text-gray-600">About</button>
              <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="text-left font-medium text-gray-600">Contact</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Award className="text-orange-400 mr-3" size={32} />
                <span className="text-orange-400 font-semibold text-lg">Award-Winning Artisan</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Sustainable Art from
                <span className="text-orange-400 block">Recycled Steel</span>
              </h1>
              <p className="text-xl mb-8 text-gray-300 leading-relaxed max-w-lg">
                Transform your space with one-of-a-kind sculptures and furniture. Each piece is handcrafted from industrial waste, combining environmental responsibility with exceptional artistry.
              </p>
              
              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 mb-8 text-sm text-gray-300">
                <div className="flex items-center">
                  <Shield className="mr-2 text-green-400" size={20} />
                  <span>Lifetime Warranty</span>
                </div>
                <div className="flex items-center">
                  <Truck className="mr-2 text-blue-400" size={20} />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center">
                  <Users className="mr-2 text-purple-400" size={20} />
                  <span>500+ Happy Customers</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setCurrentPage('products')}
                  className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 flex items-center justify-center"
                >
                  Explore Collection
                  <ArrowRight className="ml-2" size={20} />
                </button>
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="border-2 border-white hover:bg-white hover:text-gray-800 px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Our Story
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1648374/pexels-photo-1648374.jpeg" 
                alt="Steel sculpture workshop"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Tons Recycled</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-500 mb-2">200+</div>
              <div className="text-gray-600 font-medium">Pieces Created</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-500 mb-2">98%</div>
              <div className="text-gray-600 font-medium">Customer Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-500 mb-2">15+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Pieces</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most popular creations. Each piece is unique, handcrafted with meticulous attention to detail and environmental consciousness.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <Heart size={20} className="text-gray-600" />
                    </button>
                  </div>
                  {product.customizable && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        Customizable
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-orange-500 uppercase tracking-wide">
                      {product.category}
                    </span>
                    <div className="flex items-center">
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.8</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span>Lead time: {product.leadTime}</span>
                    <span className="flex items-center">
                      <CheckCircle size={14} className="mr-1 text-green-500" />
                      In Stock
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-800">${product.price}</span>
                      <p className="text-xs text-gray-500">Free shipping</p>
                    </div>
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="bg-gray-800 hover:bg-orange-500 text-white px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Muth Studio</h2>
            <p className="text-xl text-gray-600">Exceptional craftsmanship meets environmental responsibility</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Lifetime Warranty</h3>
              <p className="text-gray-600">Every piece comes with our lifetime craftsmanship guarantee. We stand behind our work.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Custom Commissions</h3>
              <p className="text-gray-600">Work directly with our artisan to create a piece perfectly tailored to your vision and space.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Award-Winning Design</h3>
              <p className="text-gray-600">Recognized for excellence in sustainable art and innovative use of recycled materials.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Crafting Beauty from Waste</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Muth Studio, we believe in the transformative power of sustainable art. Every piece in our collection is meticulously crafted from recycled steel and industrial waste, breathing new life into materials that would otherwise end up in landfills.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  <span className="text-gray-700">100% recycled and reclaimed materials</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  <span className="text-gray-700">Handcrafted by experienced artisans</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  <span className="text-gray-700">Custom sizing and finishes available</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  <span className="text-gray-700">Nationwide shipping and installation</span>
                </div>
              </div>
              <button 
                onClick={() => setCurrentPage('about')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Learn More
              </button>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1453928/pexels-photo-1453928.jpeg" 
                alt="Artist at work"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const ProductsPage = () => (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Collection</h1>
          <p className="text-xl text-gray-600">Discover unique pieces crafted from recycled steel</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                categoryFilter === 'all' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setCategoryFilter('sculpture')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                categoryFilter === 'sculpture' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Sculptures
            </button>
            <button
              onClick={() => setCategoryFilter('furniture')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                categoryFilter === 'furniture' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Furniture
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">Out of Stock</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-500 uppercase tracking-wide">
                    {product.category}
                  </span>
                  <div className="flex items-center">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">4.8</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-800">${product.price}</span>
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="bg-gray-800 hover:bg-orange-500 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Muth Studio</h1>
          <p className="text-xl text-gray-600">Transforming industrial waste into artistic treasures</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <img 
            src="https://images.pexels.com/photos/1292115/pexels-photo-1292115.jpeg" 
            alt="Studio workshop"
            className="w-full h-96 object-cover rounded-lg mb-8"
          />

          <div className="bg-gray-50 p-8 rounded-lg mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              At Muth Studio, we are passionate about creating beautiful, functional art from materials that would otherwise end up in landfills. Our mission is to demonstrate that sustainability and beauty can go hand in hand, creating pieces that not only enhance your space but also contribute to a healthier planet.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Each piece in our collection is carefully crafted from recycled steel, industrial waste, and reclaimed materials. We believe that every discarded material has the potential to become something extraordinary, and our role is to unlock that potential through thoughtful design and skilled craftsmanship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Sustainable Process</h3>
              <p className="text-gray-600 leading-relaxed">
                Our workshop operates on principles of zero waste and maximum creativity. We source materials from local construction sites, manufacturing facilities, and demolition projects, giving new life to what others consider waste.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Custom Commissions</h3>
              <p className="text-gray-600 leading-relaxed">
                We work closely with clients to create custom pieces that fit their specific vision and space requirements. From large-scale installations to intimate furniture pieces, we bring your ideas to life.
              </p>
            </div>
          </div>

          <div className="bg-orange-50 p-8 rounded-lg">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Environmental Impact</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-green-500 mb-2">500+</div>
                <div className="text-gray-600 font-medium">Tons of Steel Recycled</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-500 mb-2">85%</div>
                <div className="text-gray-600 font-medium">Waste Reduction</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-500 mb-2">200+</div>
                <div className="text-gray-600 font-medium">Unique Pieces Created</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Get In Touch</h1>
          <p className="text-xl text-gray-600">Ready to commission a custom piece or have questions about our work?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Mail className="text-orange-500 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Email</h3>
                  <p className="text-gray-600">hello@muth.studio</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="text-orange-500 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Phone</h3>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="text-orange-500 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Studio Address</h3>
                  <p className="text-gray-600">
                    123 Industrial Way<br />
                    Creative District<br />
                    City, State 12345
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Studio Hours</h3>
              <div className="space-y-2 text-gray-600">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: By appointment only</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option>Custom Sculpture</option>
                  <option>Furniture Commission</option>
                  <option>Installation Project</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Tell us about your project or question..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  const ProductModal = ({ product }: { product: Product }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button 
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50"
          >
            <X size={24} />
          </button>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-96 object-cover"
          />
        </div>
        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-orange-500 uppercase tracking-wide">
              {product.category}
            </span>
            <div className="flex items-center">
              <Star size={20} className="text-yellow-400 fill-current" />
              <Star size={20} className="text-yellow-400 fill-current" />
              <Star size={20} className="text-yellow-400 fill-current" />
              <Star size={20} className="text-yellow-400 fill-current" />
              <Star size={20} className="text-yellow-400 fill-current" />
              <span className="text-gray-600 ml-2">(12 reviews)</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h2>
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">{product.description}</p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">Specifications</h3>
              <div className="space-y-3 text-gray-600">
                <div className="flex justify-between">
                  <span>Dimensions:</span>
                  <span className="font-medium">{product.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span>Weight:</span>
                  <span className="font-medium">{product.weight}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lead Time:</span>
                  <span className="font-medium">{product.leadTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>Customizable:</span>
                  <span className="font-medium">{product.customizable ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">Materials</h3>
              <div className="space-y-2">
                {product.materials.map((material, index) => (
                  <div key={index} className="flex items-center text-gray-600">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    <span>{material}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center text-sm text-gray-600">
                  <Shield className="text-green-500 mr-2" size={16} />
                  <span>Lifetime warranty included</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-gray-800">${product.price}</span>
              <p className="text-sm text-gray-500 mt-1">Free shipping included</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-colors">
                <Heart className="inline mr-2" size={18} />
                Add to Wishlist
              </button>
              {product.inStock ? (
                <button 
                  onClick={() => {
                    addToCart(product);
                    setSelectedProduct(null);
                  }}
                  className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  <ShoppingCart className="inline mr-2" size={18} />
                  Add to Cart
                </button>
              ) : (
                <button 
                  disabled
                  className="px-8 py-3 bg-gray-400 text-white rounded-lg font-semibold cursor-not-allowed"
                >
                  Out of Stock
                </button>
              )}
            </div>
          </div>
          
          {product.customizable && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Users className="text-blue-600 mr-2" size={20} />
                <span className="font-semibold text-blue-800">Custom Commission Available</span>
              </div>
              <p className="text-blue-700 text-sm">
                This piece can be customized to your specifications. Contact us to discuss dimensions, finishes, and design modifications.
              </p>
              <button 
                onClick={() => {
                  setSelectedProduct(null);
                  setCurrentPage('contact');
                }}
                className="mt-3 text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center"
              >
                Request Custom Quote
                <ArrowRight className="ml-1" size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const CartSidebar = () => (
    <div className={`fixed inset-y-0 right-0 w-96 bg-white shadow-2xl transform transition-transform z-50 ${showCart ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex items-center justify-between p-6 border-b">
        <h2 className="text-xl font-bold text-gray-800">Shopping Cart</h2>
        <button onClick={() => setShowCart(false)}>
          <X size={24} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        {cartItems.length === 0 ? (
          <div className="text-center mt-8">
            <ShoppingCart className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500 mb-4">Your cart is empty</p>
            <button 
              onClick={() => {
                setShowCart(false);
                setCurrentPage('products');
              }}
              className="text-orange-500 hover:text-orange-600 font-medium"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">Lead time: {item.leadTime}</p>
                  <p className="text-orange-500 font-bold">${item.price}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={20} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {cartItems.length > 0 && (
        <div className="p-6 border-t">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-orange-500">
              ${cartItems.reduce((total, item) => total + item.price, 0)}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-4 text-center">Free shipping on all orders</p>
          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
      
      {selectedProduct && <ProductModal product={selectedProduct} />}
      <CartSidebar />
      
      {showCart && <div className="fixed inset-0 bg-black bg-opacity-25 z-40" onClick={() => setShowCart(false)}></div>}
    </div>
  );
}

export default App;