import Image from "next/image";
import { Phone, Mail, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ImageCarousel } from "@/components/ImageCarousel";
import reviews from "@/data/reviews.json";

export default function Home() {
  const address = "72 Gary Martin Drive, Bedford, Halifax, NS, Canada";
  const phone = "(902) 222-1494";
  const email = "viamarieatienza@yahoo.com";
  const uberEatsUrl = "https://www.ubereats.com/ca/store/la-rozzi-bistro/SRCTbMOTTJmd02KkfZpYbw";

  const avgRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header Section */}
      <header className="bg-orange-600 text-white py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.png"
                alt="LaRozzi Logo"
                width={80}
                height={80}
                className="rounded-full bg-white p-2"
              />
              <div>
                <h1 className="text-5xl md:text-6xl font-pacifico">LaRozzi</h1>
                <p className="text-orange-100 text-lg mt-1">Authentic Filipino Restaurant</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-3 text-sm md:text-base">
              <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-orange-200 transition">
                <Phone className="w-5 h-5" />
                <span>{phone}</span>
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-orange-200 transition">
                <Mail className="w-5 h-5" />
                <span>{email}</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span className="text-sm">{address}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Uber Eats */}
      <section className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Experience the Taste of the Philippines
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          La Rozzi Bistro in Halifax serves a variety of Filipino-inspired dishes, with a focus on satisfying combo meals.
          Enjoy our crispy fried chicken, flavorful chicken sandwiches, traditional Palabok, Filipino-style spaghetti,
          Chao Fan with siomai, and our famous Crispy Pata!
        </p>
        <Button
          asChild
          size="lg"
          className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6"
        >
          <a href={uberEatsUrl} target="_blank" rel="noopener noreferrer">
            Order on Uber Eats
          </a>
        </Button>
      </section>

      {/* Image Carousel */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Delicious Food</h2>
        <ImageCarousel />
      </section>

      {/* Menu Preview */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Menu</h2>
        <div className="max-w-4xl mx-auto">
          <Image
            src="/menu.png"
            alt="LaRozzi Menu"
            width={1200}
            height={800}
            className="rounded-lg shadow-xl"
          />
        </div>
      </section>

      {/* Reviews Section */}
      <section className="container mx-auto px-4 py-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <h2 className="text-3xl font-bold text-gray-800">Google Reviews</h2>
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-600 font-semibold">
                {avgRating.toFixed(1)} out of 5 ({reviews.length} reviews)
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <Card key={review.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-semibold">
                      {review.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{review.author}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Find Us Here</h2>
        <div className="max-w-4xl mx-auto">
          <div className="rounded-lg overflow-hidden shadow-xl h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2829.6719894537747!2d-63.71466!3d44.74389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4b5a26c5d5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2s72%20Gary%20Martin%20Dr%2C%20Bedford%2C%20NS%20B4A%204E9%2C%20Canada!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="mt-4 text-center">
            <p className="text-gray-600 mb-2">{address}</p>
            <Button asChild variant="outline">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-pacifico mb-4">LaRozzi</h3>
          <p className="text-gray-400 mb-4">Authentic Filipino Restaurant</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm">
            <span>{phone}</span>
            <span className="hidden md:inline">•</span>
            <span>{email}</span>
            <span className="hidden md:inline">•</span>
            <span>{address}</span>
          </div>
          <p className="text-gray-500 mt-6 text-sm">
            © {new Date().getFullYear()} LaRozzi Filipino Restaurant. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
