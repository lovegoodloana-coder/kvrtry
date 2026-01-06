import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ChefHat, Heart, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export const Home = () => {
  const features = [
    {
      icon: ChefHat,
      title: 'Authentic Kerala Cuisine',
      description: 'Traditional homestyle dishes prepared with authentic recipes and fresh ingredients',
    },
    {
      icon: Heart,
      title: 'Healthy Options',
      description: 'Nutritious soups and balanced meals for health-conscious diners',
    },
    {
      icon: Star,
      title: 'Sunday Brunch Buffet',
      description: 'Special Kerala breakfast featuring appam, puttu, beef stew, and more',
    },
  ];

  const specialties = [
    'Appam & Beef Stew',
    'Puttu & Chicken Kuruma',
    'Kerala Biriyani',
    'Fresh Seafood',
    'Healthy Soups',
    'Traditional Meals',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-purple-50" />
        
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
              <div className="inline-block">
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                  Authentic Kerala Cuisine
                </span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-gray-900 via-purple-800 to-gray-900 bg-clip-text text-transparent">
                  Welcome to
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                  Kraves
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience the warmth of Kerala's homestyle cooking with our authentic dishes,
                healthy options, and legendary Sunday Brunch Buffet.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/menu">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
                    View Menu
                  </Button>
                </Link>
                <a href="tel:+919777446467">
                  <Button
                    variant="outline"
                    className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-6 text-lg transition-all duration-300 hover:shadow-lg"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Reserve Table
                  </Button>
                </a>
              </div>

              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <MapPin className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-semibold text-gray-900">Piravom</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Clock className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Opening Hours</p>
                    <p className="font-semibold text-gray-900">8 AM - 10 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative animate-in fade-in slide-in-from-right duration-700">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src="https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/31katzou_kraves-resto-cafe-piravom-ernakulam-eqah9c7rwq.webp"
                  alt="Kraves Resto Cafe"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Star className="w-8 h-8 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">4.5+</p>
                    <p className="text-sm text-gray-600">Customer Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-purple-600">Kraves</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We bring you the finest Kerala cuisine with authentic flavors and healthy options
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group border-2 border-gray-100 hover:border-purple-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <CardContent className="p-8 text-center">
                  <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-6 group-hover:bg-purple-600 transition-colors duration-300">
                    <feature.icon className="w-8 h-8 text-purple-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Featured <span className="text-purple-600">Dishes</span>
            </h2>
            <p className="text-xl text-gray-600">Taste the authentic flavors of Kerala</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <div className="aspect-square">
                <img
                  src="https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/4vfx45ks_images%20%285%29.jpeg"
                  alt="Kerala Porotta & Beef"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-xl mb-2">Kerala Porotta & Beef</h3>
                  <p className="text-purple-300 text-sm">Traditional homestyle favorite</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <div className="aspect-square">
                <img
                  src="https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/6qoj8rdd_images%20%284%29.jpeg"
                  alt="Fish Alfaham"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-xl mb-2">Fish Alfaham</h3>
                  <p className="text-purple-300 text-sm">Grilled to perfection</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <div className="aspect-square">
                <img
                  src="https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/jr313nhu_images%20%283%29.jpeg"
                  alt="Special Dishes"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-xl mb-2">Special Platters</h3>
                  <p className="text-purple-300 text-sm">Signature combinations</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <div className="aspect-square">
                <img
                  src="https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/d2cciex9_images%20%282%29.jpeg"
                  alt="More Specialties"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-xl mb-2">Variety of Dishes</h3>
                  <p className="text-purple-300 text-sm">Something for everyone</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/ea0w6ldr_kraves-resto-cafe-piravom-ernakulam-vm3mt94.webp"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/95 via-purple-800/90 to-purple-900/95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="text-purple-300">Specialties</span>
            </h2>
            <p className="text-xl text-purple-100">Must-try dishes that define Kerala cuisine</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {specialties.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center group cursor-pointer"
              >
                <p className="font-semibold text-white group-hover:text-purple-200 transition-colors duration-300">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Experience Kerala's Finest Cuisine
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Visit us today or call to reserve your table for our special Sunday Brunch Buffet
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
                <MapPin className="w-5 h-5 mr-2" />
                Visit Us
              </Button>
            </Link>
            <a href="tel:+919777446467">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-6 text-lg transition-all duration-300 hover:shadow-xl"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call: 9777 446 467
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};