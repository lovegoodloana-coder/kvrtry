import React, { useState } from 'react';
import { Star, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { menuData } from '../data/menuData';

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('starters');

  const categories = [
    { id: 'starters', name: 'Starters', data: menuData.starters },
    { id: 'soups', name: 'Soups', data: menuData.soups },
    { id: 'vegetarian', name: 'Vegetarian', data: menuData.vegetarian },
    { id: 'chicken', name: 'Chicken', data: menuData.chicken },
    { id: 'beef', name: 'Beef', data: menuData.beef },
    { id: 'seafood', name: 'Seafood', data: menuData.seafood },
    { id: 'rice', name: 'Rice & Kappa', data: menuData.rice },
    { id: 'breads', name: 'Breads', data: menuData.breads },
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4 animate-in fade-in slide-in-from-top duration-500">
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
              Our Menu
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 animate-in fade-in slide-in-from-top duration-700">
            Discover <span className="text-purple-600">Authentic Flavors</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-in fade-in slide-in-from-top duration-900">
            From traditional Kerala dishes to modern favorites, explore our carefully curated menu
          </p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="space-y-8">
            {/* Category Tabs */}
            <div className="bg-white rounded-2xl shadow-lg p-2">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 bg-transparent">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="data-[state=active]:bg-purple-600 data-[state=active]:text-white transition-all duration-300 hover:bg-purple-50 rounded-lg py-3 font-medium"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Menu Items */}
            {categories.map((category) => (
              <TabsContent
                key={category.id}
                value={category.id}
                className="animate-in fade-in slide-in-from-bottom duration-500"
              >
                <Card className="border-2 border-purple-100 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-t-lg">
                    <CardTitle className="text-2xl flex items-center">
                      <Sparkles className="w-6 h-6 mr-3" />
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      {category.data.map((item, index) => (
                        <div
                          key={index}
                          className="group flex justify-between items-start p-4 rounded-lg hover:bg-purple-50 transition-all duration-300 border border-gray-100 hover:border-purple-200 hover:shadow-md"
                        >
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                                {item.name}
                              </h3>
                              {item.special && (
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                              )}
                            </div>
                          </div>
                          <div className="ml-4 flex-shrink-0">
                            <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-bold">
                              ₹{item.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>

          {/* Special Note */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 border-2 border-purple-200">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-purple-100 rounded-full">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Chef's Specials</h3>
                <p className="text-gray-600 leading-relaxed">
                  Items marked with a star <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 inline" /> are our
                  house specialties, prepared with unique recipes and authentic Kerala flavors.
                </p>
                <p className="text-gray-600 mt-2">
                  <span className="font-semibold">Note:</span> Seafood prices may vary based on seasonal availability.
                  Please contact us for current prices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};