import React, { useState } from 'react';
import { ImageIcon, ZoomIn } from 'lucide-react';
import { Dialog, DialogContent } from '../components/ui/dialog';

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/31katzou_kraves-resto-cafe-piravom-ernakulam-eqah9c7rwq.webp',
      title: 'Kraves Resto Cafe Exterior',
      category: 'Restaurant',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/4vfx45ks_images%20%285%29.jpeg',
      title: 'Kerala Porotta & Beef',
      category: 'Food',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/6qoj8rdd_images%20%284%29.jpeg',
      title: 'Fish Alfaham',
      category: 'Food',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/jr313nhu_images%20%283%29.jpeg',
      title: 'Special Momos',
      category: 'Food',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/d2cciex9_images%20%282%29.jpeg',
      title: 'Beef Ribs Mandi',
      category: 'Food',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/ea0w6ldr_kraves-resto-cafe-piravom-ernakulam-vm3mt94.webp',
      title: 'Chilli Chicken Dry',
      category: 'Food',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/pxnfi1yg_kraves-resto-cafe-piravom-ernakulam-7nj0ja5%20%281%29.webp',
      title: 'Our Complete Menu',
      category: 'Menu',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/nk2x098c_images%20%286%29.jpeg',
      title: 'Special Combo Dishes',
      category: 'Food',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/wbtwmwfu_images%20%285%29.jpeg',
      title: 'Traditional Kerala Meals',
      category: 'Food',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_kraves-cafe/artifacts/ri4np8m7_images%20%284%29.jpeg',
      title: 'Fresh Fish Preparations',
      category: 'Food',
    },
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4 animate-in fade-in slide-in-from-top duration-500">
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
              Gallery
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 animate-in fade-in slide-in-from-top duration-700">
            A Visual <span className="text-purple-600">Journey</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-in fade-in slide-in-from-top duration-900">
            Explore our restaurant, dishes, and the warm atmosphere that makes Kraves special
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer animate-in fade-in slide-in-from-bottom duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-purple-300 font-semibold mb-1">{image.category}</p>
                        <h3 className="text-white font-bold text-lg">{image.title}</h3>
                      </div>
                      <ZoomIn className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <p className="text-xs text-purple-300 font-semibold mb-1">{selectedImage.category}</p>
                <h3 className="text-white font-bold text-2xl">{selectedImage.title}</h3>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl shadow-2xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <ImageIcon className="w-16 h-16 mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Visit Us to Experience More
              </h2>
              <p className="text-lg text-purple-100 mb-8">
                These images are just a glimpse. Come visit us to experience the full ambiance,
                aromas, and flavors of Kraves!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};