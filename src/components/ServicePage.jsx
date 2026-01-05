import React, { useState } from 'react';
import { 
  ArrowRight, 
  Globe, 
  Shield, 
  TrendingUp, 
  Clock, 
  Users,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  Send,
  CreditCard,
  Banknote,
  Building,
  Menu,
  X,
  ChevronDown,
  Search
} from 'lucide-react';

const ServicePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 1,
      title: 'Currency Exchange',
      description: 'Exchange your currency seamlessly with the best rates around Noida Extension.',
      image: 'bg_img_blok_5oz8',
      icon: <DollarSign className="h-8 w-8" />,
      features: ['Best Exchange Rates', '150+ Currencies', 'Instant Processing', 'Zero Hidden Charges'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'Western Union',
      description: 'Send money quickly across the world via Western Union with trusted service.',
      image: 'bg_img_blok_2r4d',
      icon: <Send className="h-8 w-8" />,
      features: ['Global Network', 'Fast Transfer', '24/7 Service', 'Trackable'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 3,
      title: 'Moneygram Transfer',
      description: 'Reliable Moneygram transfers making your international payments stress-free.',
      image: 'bg_img_blok_6vs7',
      icon: <Banknote className="h-8 w-8" />,
      features: ['Reliable Service', 'Low Fees', 'Multiple Locations', 'Secure'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      title: 'Ria Transfer',
      description: 'Use Ria Transfer for safe, smooth, and affordable money remittances.',
      image: 'bg_img_blok_ekpo',
      icon: <Building className="h-8 w-8" />,
      features: ['Affordable Rates', 'Quick Processing', 'Wide Coverage', 'Easy Tracking'],
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 5,
      title: 'Forex Cards',
      description: 'Get secure Forex Cards for hassle-free spending during your foreign travel.',
      image: 'bg_img_blok_spnb',
      icon: <CreditCard className="h-8 w-8" />,
      features: ['Multi-currency', 'Zero Liability', 'Emergency Support', 'Reloadable'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      id: 6,
      title: 'Outward Remittances',
      description: 'Facilitating outward remittances with transparency and competitive rates.',
      image: 'bg_img_blok_5oj8',
      icon: <Globe className="h-8 w-8" />,
      features: ['Competitive Rates', 'Transparent Fees', 'Fast Processing', 'Compliance'],
      color: 'from-teal-500 to-green-500'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Happy Customers', icon: <Users className="h-6 w-6" /> },
    { value: '₹500Cr+', label: 'Amount Exchanged', icon: <TrendingUp className="h-6 w-6" /> },
    { value: '150+', label: 'Currencies', icon: <Globe className="h-6 w-6" /> },
    { value: '24/7', label: 'Support', icon: <Clock className="h-6 w-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      
      {/* Navbar with Images */}
<nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-20">

      {/* LOGO UPDATED */}
      <div className="flex items-center space-x-3">
        <div className="relative">
          <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-600 to-green-500 flex items-center justify-center">
            <DollarSign className="h-6 w-6 text-white" />
          </div>

          <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-white border shadow-md flex items-center justify-center">
            <span className="text-lg">🇺🇸</span>
          </div>

          <div className="absolute -bottom-2 -left-2 h-8 w-8 rounded-full bg-white border shadow-md flex items-center justify-center">
            <span className="text-lg">🇪🇺</span>
          </div>
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Currency Mart Forex Money Exchange Services
          </h1>
          <p className="text-xs text-gray-500">Trusted Currency Exchange</p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
        <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</a>

        {/* EDITED: Services now scrolls */}
        <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition">
          Services 
        </a>

        <div className="flex items-center space-x-4">
          <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-500 text-white font-medium rounded-full hover:shadow-lg transition-all duration-300">
            Get Quote
          </button>
        </div>
      </div>

      {/* Mobile Menu Btn */}
      <div className="md:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    {isMenuOpen && (
      <div className="md:hidden border-t border-gray-200 py-4">
        <div className="flex flex-col space-y-3">
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2">Home</a>

          {/* EDITED HERE ALSO */}
          <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2">
            Services
          </a>

          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2">Exchange Rates</a>

          <div className="flex flex-col space-y-3 px-4 pt-4">
            <button className="py-2 bg-gradient-to-r from-blue-600 to-green-500 text-white font-medium rounded-lg">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
</nav>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white overflow-hidden">

        <div className="relative container mx-auto px-4 py-2 lg:py-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Trusted Foreign Currency Exchange & 
                <span className="text-yellow-300"> International Money Transfer</span>
              </h1>

              <p className="text-xl mb-10 text-blue-100 max-w-3xl">
                Serving Indirapuram & Noida Extension with a complete range of trusted foreign currency exchange 
                and international money transfer solutions.
              </p>
            </div>

            {/* Hero Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-xl overflow-hidden shadow-xl">
                <img src='/mon3.avif' />
              </div>
              <div className="aspect-square rounded-xl overflow-hidden shadow-xl">
                <img src='/mon2.jpg' />
              </div>
              <div className="col-span-2 aspect-[2/1] rounded-xl overflow-hidden shadow-xl">
                <img src='/mon5.avif' />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 -mt-2 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-blue-50 mb-4">
                <div className="text-blue-600">{stat.icon}</div>
              </div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Cards */}
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
              
              <div className={`h-48 bg-gradient-to-br ${service.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>

                <div className="relative p-6 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="h-14 w-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                      {service.icon}
                    </div>
                    <span className="px-3 py-1 bg-white/20 rounded-full text-white text-sm">
                      Featured
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-white/90">{service.description}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="p-6">
                <h4 className="font-bold text-gray-900 mb-4">Key Features:</h4>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-gray-100">
  <button
    className="w-full flex items-center justify-center gap-2 py-3 
               bg-gradient-to-r from-blue-500 to-blue-600 
               text-white font-medium rounded-lg 
               hover:shadow-lg hover:scale-[1.02] 
               transition-all duration-200 group"
  >
    Get Started
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </button>
</div>

              </div>

            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mt-24 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="text-center p-6">
              <div className="h-16 w-16 mx-auto rounded-full bg-blue-100 flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Trusted & Secure</h3>
              <p className="text-gray-600">
                Licensed and regulated services with bank-level security for all transactions.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="h-16 w-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Best Rates Guaranteed</h3>
              <p className="text-gray-600">
                We offer the most competitive exchange rates in the region with no hidden charges.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="h-16 w-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-6">
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quick Processing</h3>
              <p className="text-gray-600">
                Fast and efficient service with most transactions completed within minutes.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* FOOTER WITH MAP */}
<div className="bg-black text-white py-12 mt-0 border-t border-gray-700">
  <div className="container mx-auto px-4 max-w-6xl">

    <h2 className="text-2xl font-bold mb-6 text-center">
      Find Us On Map
    </h2>

    {/* UPDATED MAP */}
    <div className="w-full h-[350px] rounded-xl overflow-hidden shadow-lg mb-10">
      <iframe
        title="currency mart forex map"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112044.85809550238!2d77.22498484335938!3d28.647685100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb43193a3da3%3A0x81b1e74fbfddf251!2sCurrency%20Mart%20Forex%20Money%20Exchange%20Services!5e0!3m2!1sen!2sin!4v1765541034566!5m2!1sen!2sin"
      ></iframe>
    </div>

    <div className="text-center text-gray-300 space-y-2">
      <p className="text-lg font-semibold">
        Currency Mart Forex Money Exchange Services
      </p>

      <p>
        First Floor, Harsha City Mall, Shop No: F-105,<br/>
        Plot No. SK-II/B, Shakti Khand 2,<br/>
        Indirapuram, Ghaziabad, Uttar Pradesh
      </p>

      <p className="mt-2">
        📞 <a href="tel:+919350960166" className="text-blue-400 hover:underline">
          93509 60166
        </a>
      </p>
    </div>

  </div>
</div>

{/* FOOTER */}
<div className="bg-gray-800 text-white py-8 relative">
  <div className="container mx-auto px-4">
    <div className="flex flex-col md:flex-row justify-between items-center">

      <div className="flex items-center space-x-2 mb-4 md:mb-0">
        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
          <DollarSign className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold">
            Currency Mart Forex Money Exchange Services
          </h3>
          <p className="text-gray-400 text-sm">
            Trusted Currency Exchange
          </p>
        </div>
      </div>

      <div className="text-center md:text-right">
        <p className="text-gray-400">
          © 2024 Currency Mart Forex. All rights reserved.
        </p>
        <p className="text-gray-400 text-sm">
          Licensed Money Transfer | RBI Compliant
        </p>
      </div>

    </div>
  </div>

  {/* BOTTOM-RIGHT DESIGN CREDIT */}
  <div className="absolute bottom-2 right-4 text-gray-400 text-sm">
    Designed by{" "}
    <a 
      href="https://digitalexpressindia.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-blue-400 hover:text-blue-300 font-semibold"
    >
      DigitalExpressIndia.com
    </a>
  </div>
</div>


      {/* ⭐ ADDED: WHATSAPP & CALL FLOATING BUTTONS */}
      <div className="fixed right-5 bottom-5 flex flex-col gap-4 z-50">

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919350960166"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition transform duration-300"
        >
          <img src="https://cdn-icons-png.flaticon.com/512/124/124034.png" className="w-8 h-8" />
        </a>

        {/* Call Button */}
        <a
          href="tel:9350960166"
          className="w-14 h-14 bg-blue-600 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition transform duration-300"
        >
          <Phone className="w-7 h-7 text-white" />
        </a>

      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
};

export default ServicePage;
