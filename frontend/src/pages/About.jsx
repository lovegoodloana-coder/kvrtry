import React from 'react';
import { Heart, Users, Award, Clock } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

export const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every dish is prepared with care, using traditional recipes passed down through generations.',
    },
    {
      icon: Users,
      title: 'Family Friendly',
      description: 'A warm, welcoming atmosphere perfect for families, friends, and food lovers.',
    },
    {
      icon: Award,
      title: 'Quality Ingredients',
      description: 'We source the finest, freshest ingredients to ensure authentic Kerala flavors.',
    },
    {
      icon: Clock,
      title: 'Years of Experience',
      description: 'Bringing you the best of Kerala cuisine with expertise and passion.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50 overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top duration-700">
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-purple-600">Kraves</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Your destination for authentic Kerala homestyle cuisine in the heart of Piravom
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
              <h2 className="text-4xl font-bold text-gray-900">
                Our <span className="text-purple-600">Story</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Kraves Resto Cafe was born from a passion for authentic Kerala cuisine and a desire
                to share the warmth of traditional homestyle cooking with our community.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Located in Korappillil Sans Plaza, near the Water Authority Office in Piravom, we've
                become a beloved destination for families, professionals, and food enthusiasts seeking
                genuine Kerala flavors.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                From our signature Sunday Brunch Buffet featuring appam, puttu, beef stew, and chicken
                kuruma to our daily menu of healthy soups and traditional meals, every dish tells a
                story of Kerala's rich culinary heritage.
              </p>
            </div>

            <div className="relative animate-in fade-in slide-in-from-right duration-700">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/31katzou_kraves-resto-cafe-piravom-ernakulam-eqah9c7rwq.webp"
                  alt="Kraves Restaurant"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              What We <span className="text-purple-600">Stand For</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our values guide everything we do, from sourcing ingredients to serving our guests
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group border-2 border-gray-100 hover:border-purple-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <CardContent className="p-8 text-center">
                  <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-6 group-hover:bg-purple-600 transition-colors duration-300">
                    <value.icon className="w-8 h-8 text-purple-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sunday Brunch Highlight */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Famous Sunday Brunch Buffet
          </h2>
          <p className="text-xl mb-8 text-purple-100 leading-relaxed">
            Join us every Sunday for an authentic Kerala breakfast experience featuring appam, puttu,
            beef stew, chicken kuruma, plum cake, and more traditional delicacies.
          </p>
          <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm px-6 py-4 rounded-full">
            <Clock className="w-6 h-6" />
            <span className="font-semibold text-lg">Every Sunday | Special Breakfast Spread</span>
          </div>
        </div>
      </section>

      {/* Health Focus */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              <span className="text-purple-600">Healthy</span> & Delicious
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              We believe that healthy food doesn't have to compromise on taste. Our menu features a
              variety of nutritious soups, balanced meals, and wholesome options prepared with fresh,
              quality ingredients.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're looking for traditional Kerala flavors or health-conscious choices,
              Kraves offers the perfect blend of taste, nutrition, and authenticity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};