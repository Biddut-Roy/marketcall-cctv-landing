"use client";

import {
  Shield,
  Camera,
  Phone,
  CheckCircle,
  Star,
  Clock,
  MapPin,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const phoneNumber = "+1 (844) 582-17-95"; // Replace with actual phone number

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center bg-blue-600/20 text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                <Shield className="w-4 h-4 mr-2" />
                Trusted by 50,000+ Homeowners
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Protect Your Home with
                <span className="text-blue-400 block">Professional CCTV</span>
              </h1>

              <p className="text-xl text-gray-300 leading-relaxed">
                State-of-the-art security camera systems installed by certified
                professionals. Get 24/7 protection, remote monitoring, and peace
                of mind for your family.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <a href="tel:+18445821795">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now for Quote
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
                >
                  <a href="tel:+18445821795">+1 (844) 582-1795</a>
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-300">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                  Installation Quote
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                  Licensed & Insured
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                  24/7 Support
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="aspect-video bg-slate-800 rounded-lg mb-6 flex items-center justify-center">
                  {/* <Camera className="w-16 h-16 text-blue-400" /> */}
                  <img
                    src="https://igzy.com/wp-content/uploads/2024/03/What-is-CCTV.jpg"
                    alt="CCTV-IMG"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Camera Quality</span>
                    <span className="text-white font-semibold">
                      4K Ultra HD
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Night Vision</span>
                    <span className="text-white font-semibold">
                      100ft Range
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Storage</span>
                    <span className="text-white font-semibold">
                      Cloud + Local
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Mobile App</span>
                    <span className="text-white font-semibold">
                      iOS & Android
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-slate-900">50,000+</div>
              <div className="text-gray-600">Homes Protected</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-slate-900">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-slate-900">24/7</div>
              <div className="text-gray-600">Monitoring</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-slate-900">4.9★</div>
              <div className="text-gray-600">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Complete Home Security Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional-grade CCTV systems designed to protect what matters
              most. From installation to monitoring, we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Camera,
                title: "4K Security Cameras",
                description:
                  "Crystal-clear video quality with advanced night vision technology for 24/7 surveillance.",
              },
              {
                icon: Shield,
                title: "Professional Installation",
                description:
                  "Certified technicians ensure optimal camera placement and system configuration.",
              },
              {
                icon: Phone,
                title: "Mobile Monitoring",
                description:
                  "Access live feeds and recorded footage from anywhere using our mobile app.",
              },
              {
                icon: Clock,
                title: "24/7 Monitoring",
                description:
                  "Round-the-clock professional monitoring with instant alerts and emergency response.",
              },
              {
                icon: MapPin,
                title: "Smart Detection",
                description:
                  "AI-powered motion detection with customizable zones and intelligent alerts.",
              },
              {
                icon: Users,
                title: "Expert Support",
                description:
                  "Dedicated customer support team available to help with any questions or issues.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of satisfied homeowners who trust us with their
              security
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                location: "Austin, TX",
                rating: 5,
                text: "Excellent service from start to finish. The installation team was professional and the camera quality is outstanding. I feel much safer now.",
              },
              {
                name: "Mike Rodriguez",
                location: "Phoenix, AZ",
                rating: 5,
                text: "The mobile app is fantastic - I can check on my property from anywhere. The night vision cameras caught someone trying to break in last month.",
              },
              {
                name: "Jennifer Chen",
                location: "Denver, CO",
                rating: 5,
                text: "Great value for money. The system is easy to use and the customer support team is always helpful. Highly recommend!",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <div className="font-semibold text-slate-900">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {testimonial.location}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Secure Your Home?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Get a free consultation and custom quote for your home security
            system. Our experts will design the perfect solution for your
            property.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => (window.location.href = `tel:${phoneNumber}`)}
            >
              <Phone className="w-5 h-5 mr-2" />
              Call {phoneNumber}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
            >
              Schedule Free Consultation
            </Button>
          </div>

          <div className="mt-8 text-blue-200">
            <p>
              Call now for same-day quotes • Licensed & Insured • 24/7 Support
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <footer className="py-8 bg-gray-100 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm text-gray-600 leading-relaxed">
            <strong>Disclaimer:</strong> This site is a free service to assist
            homeowners in connecting with local service providers. All
            contractors/providers are independent and this site does not warrant
            or guarantee any work performed. It is the responsibility of the
            homeowner to verify that the hired contractor furnishes the
            necessary license and insurance required for the work being
            performed. All persons depicted in a photo or video are actors or
            models and not contractors listed on this site.
          </div>
        </div>
      </footer>
    </div>
  );
}
