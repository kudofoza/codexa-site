import React, { useState, useEffect } from 'react';
import { ShoppingCart, Check, Sparkles, Zap, DollarSign } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ReadySolutions = () => {
  const [readySolutions, setReadySolutions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/products`);
      setReadySolutions(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6">
            <ShoppingCart className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-gray-300">Ready-Made Digital Products</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            Launch Your Business
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {' '}Today
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Pre-built solutions that save months of development time and thousands in costs
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {loading ? (
            <div className="col-span-full text-center text-gray-400 py-12">
              Loading products...
            </div>
          ) : readySolutions.length === 0 ? (
            <div className="col-span-full text-center text-gray-400 py-12">
              No products available
            </div>
          ) : (
            readySolutions.map((product) => (
            <Card
              key={product.id}
              className={`bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border-white/10 overflow-hidden hover:scale-105 transition-all duration-500 group relative ${
                product.popular ? 'ring-2 ring-blue-500/50' : ''
              }`}
            >
              {/* Popular Badge */}
              {product.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none px-3 py-1 flex items-center space-x-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Popular</span>
                  </Badge>
                </div>
              )}

              <CardContent className="p-8">
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {product.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {product.description}
                  </p>
                </div>

                {/* Problem/Solution */}
                <div className="space-y-3 mb-6">
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <div className="text-red-400 text-xs font-semibold mb-1">Problem</div>
                    <div className="text-gray-300 text-sm">{product.problem}</div>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                    <div className="text-green-400 text-xs font-semibold mb-1">Solution</div>
                    <div className="text-gray-300 text-sm">{product.solution}</div>
                  </div>
                </div>

                {/* Monetization */}
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <DollarSign className="w-4 h-4 text-blue-400" />
                    <span className="text-blue-400 text-xs font-semibold">Monetization</span>
                  </div>
                  <p className="text-gray-300 text-sm">{product.monetization}</p>
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <div className="text-gray-400 text-xs font-semibold mb-2">Tech Stack</div>
                  <div className="flex flex-wrap gap-2">
                    {product.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white/5 text-gray-400 px-3 py-1 rounded-full border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-end justify-between mb-4">
                    <div>
                      <div className="text-gray-400 text-sm">One-time payment</div>
                      <div className="text-4xl font-bold text-white">
                        ${product.price}
                      </div>
                    </div>
                    <div className="text-green-400 text-sm">
                      <Check className="w-5 h-5 inline mr-1" />
                      Full source code
                    </div>
                  </div>
                  <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
                      Buy Now
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))
          )}
        </div>

        {/* Features Section */}
        <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-sm border border-white/10 rounded-3xl p-12 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-12 text-center">
            What You Get With Every Product
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Instant Access',
                description: 'Download immediately after purchase. Start building right away.',
              },
              {
                icon: Check,
                title: 'Full Source Code',
                description: 'Complete access to customize and brand as your own.',
              },
              {
                icon: Sparkles,
                title: 'Documentation',
                description: 'Detailed setup guides and best practices included.',
              },
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Development CTA */}
        <div className="text-center bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Need Something Custom?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            I can build exactly what you need from scratch
          </p>
          <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
            <Button className="bg-white text-black hover:bg-gray-100 px-10 py-6 text-lg rounded-xl font-semibold transition-all duration-300 shadow-2xl hover:scale-105">
              Request Custom Development
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ReadySolutions;
