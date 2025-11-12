import { Rocket, Globe, Zap, Users, Database, BarChart3, Bot, Search, CheckCircle, Target, Code, Headphones, Instagram, Mail, DollarSign, Sparkles, TrendingUp, Shield } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-r from-blue-500 via-green-500 via-blue-400 to-sky-100 animate-gradient">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full filter blur-3xl animate-blob-1"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-sky-200 rounded-full filter blur-3xl animate-blob-2"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-green-300 rounded-full filter blur-3xl animate-blob-3"></div>
        </div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-in-up drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              Build. Automate. Elevate.
            </h1>
            <p className="text-xl md:text-2xl text-white leading-relaxed max-w-4xl mx-auto animate-fade-in-up drop-shadow-lg" style={{ animationDelay: '0.2s', opacity: 0 }}>
              We help businesses unlock their full potential with modern websites, smart CRMs, data dashboards, and AI-powered automation.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
              <a href="#contact" className="px-8 py-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl">
                Get a Free Quote
              </a>
              <a href="#solutions" className="px-8 py-4 bg-transparent border-2 border-blue-500 text-white font-semibold rounded-lg hover:bg-blue-500/20 transform hover:scale-105 transition-all duration-200 shadow-xl backdrop-blur-sm">
                See What We Build
              </a>
            </div>
            <p className="text-white text-lg flex items-center justify-center gap-2 animate-fade-in-up drop-shadow-lg" style={{ animationDelay: '0.6s', opacity: 0 }}>
              <Rocket className="w-5 h-5" />
              LaunchSite Digital – Unlocking Business Potential through Web Tech.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Our Solutions */}
      <section id="solutions" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-6 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Solutions</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From design to automation — everything you need to run your business smarter.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-16">
            <div className="group p-10 bg-gradient-to-br from-blue-50 to-white border-2 border-gray-200 rounded-3xl hover:border-blue-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                <Globe className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Website Development</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Fast, modern, and responsive websites designed to impress and convert.</p>
            </div>

            <div className="group p-10 bg-gradient-to-br from-green-50 to-white border-2 border-gray-200 rounded-3xl hover:border-green-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                <Database className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom CRM Systems</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Organize leads, clients, and operations with smart, tailored CRM tools.</p>
            </div>

            <div className="group p-10 bg-gradient-to-br from-cyan-50 to-white border-2 border-gray-200 rounded-3xl hover:border-cyan-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s', opacity: 0 }}>
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                <BarChart3 className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Dashboards</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Visualize performance, sales, and KPIs in real time.</p>
            </div>

            <div className="group p-10 bg-gradient-to-br from-purple-50 to-white border-2 border-gray-200 rounded-3xl hover:border-purple-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                <Bot className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Automation</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Save time and boost efficiency through intelligent workflows and automations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process - Vertical Timeline */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Process</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-500 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 via-teal-500 via-green-500 to-green-600 opacity-30 hidden md:block"></div>

            {/* Step 1 */}
            <div className="relative flex items-start mb-12 md:pl-24">
              <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-xl z-10 hidden md:flex">
                <Search className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div className="absolute left-14 top-8 w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-blue-600 text-sm shadow-md z-20 hidden md:flex">
                1
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full border-l-4 border-blue-500 animate-fade-in-left" style={{ animationDelay: '0.1s', opacity: 0 }}>
                <div className="flex items-center gap-3 mb-3 md:hidden">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Discovery</h3>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hidden md:block">Discovery</h3>
                <p className="text-gray-600 text-lg">We learn about your business and identify opportunities.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex items-start mb-12 md:pl-24">
              <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center shadow-xl z-10 hidden md:flex">
                <Target className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div className="absolute left-14 top-8 w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-cyan-600 text-sm shadow-md z-20 hidden md:flex">
                2
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full border-l-4 border-cyan-500 animate-fade-in-left" style={{ animationDelay: '0.2s', opacity: 0 }}>
                <div className="flex items-center gap-3 mb-3 md:hidden">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Strategy & Mockup</h3>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hidden md:block">Strategy & Mockup</h3>
                <p className="text-gray-600 text-lg">You receive a free visual plan before we start building.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex items-start mb-12 md:pl-24">
              <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center shadow-xl z-10 hidden md:flex">
                <Code className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div className="absolute left-14 top-8 w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-teal-600 text-sm shadow-md z-20 hidden md:flex">
                3
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full border-l-4 border-teal-500 animate-fade-in-left" style={{ animationDelay: '0.3s', opacity: 0 }}>
                <div className="flex items-center gap-3 mb-3 md:hidden">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Development</h3>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hidden md:block">Development</h3>
                <p className="text-gray-600 text-lg">Our team builds your website, CRM, or dashboard with precision.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative flex items-start mb-12 md:pl-24">
              <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-xl z-10 hidden md:flex">
                <Zap className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div className="absolute left-14 top-8 w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-green-600 text-sm shadow-md z-20 hidden md:flex">
                4
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full border-l-4 border-green-500 animate-fade-in-left" style={{ animationDelay: '0.4s', opacity: 0 }}>
                <div className="flex items-center gap-3 mb-3 md:hidden">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Automation</h3>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hidden md:block">Automation</h3>
                <p className="text-gray-600 text-lg">We connect your systems with smart AI workflows.</p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="relative flex items-start md:pl-24">
              <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center shadow-xl z-10 hidden md:flex">
                <Rocket className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div className="absolute left-14 top-8 w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-green-700 text-sm shadow-md z-20 hidden md:flex">
                5
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full border-l-4 border-green-600 animate-fade-in-left" style={{ animationDelay: '0.5s', opacity: 0 }}>
                <div className="flex items-center gap-3 mb-3 md:hidden">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">5</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Launch & Support</h3>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hidden md:block">Launch & Support</h3>
                <p className="text-gray-600 text-lg">Your solution goes live with continuous assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Split Layout */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative animate-fade-in-left">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-green-400 rounded-3xl transform rotate-3 opacity-10"></div>
              <div className="relative bg-gradient-to-br from-blue-50 to-green-50 p-12 rounded-3xl flex items-center justify-center shadow-xl">
                <Users className="w-64 h-64 text-blue-600 animate-float" strokeWidth={1} />
              </div>
            </div>

            <div className="space-y-8 animate-fade-in-right">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Why Businesses Choose LaunchSite Digital
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-600"></div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 animate-fade-in-right" style={{ animationDelay: '0.2s', opacity: 0 }}>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg hover:scale-110 hover:rotate-6 transition-transform duration-300">
                    <Sparkles className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Unified Digital Solutions</h3>
                    <p className="text-gray-600 text-lg">Websites, CRMs, and automation all in one place.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 animate-fade-in-right" style={{ animationDelay: '0.4s', opacity: 0 }}>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg hover:scale-110 hover:rotate-6 transition-transform duration-300">
                    <Shield className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Transparent Pricing</h3>
                    <p className="text-gray-600 text-lg">Pay once, own it for life.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 animate-fade-in-right" style={{ animationDelay: '0.6s', opacity: 0 }}>
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg hover:scale-110 hover:rotate-6 transition-transform duration-300">
                    <Headphones className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Fast & Reliable Support</h3>
                    <p className="text-gray-600 text-lg">We stay connected even after launch.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect - Horizontal Bar Style */}
      <section className="py-16">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What to Expect Working With Us</h2>
        </div>

        <div className="grid md:grid-cols-3">
          <div className="bg-white py-12 px-8 text-center group hover:bg-gray-50 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
              <CheckCircle className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Open Collaboration</h3>
            <p className="text-gray-600">We value your input and make the process simple, clear, and stress-free.</p>
          </div>

          <div className="bg-gray-50 py-12 px-8 text-center group hover:bg-gray-100 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Quick Delivery</h3>
            <p className="text-gray-600">Most projects go live within days.</p>
          </div>

          <div className="bg-white py-12 px-8 text-center group hover:bg-gray-50 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.3s', opacity: 0 }}>
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
              <TrendingUp className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Long-Term Partnership</h3>
            <p className="text-gray-600">We're here to help your business grow.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-cyan-600 to-green-500 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white animate-fade-in-up">
              Ready to See What Your Website Could Look Like?
            </h2>
            <p className="text-xl text-blue-50 animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
              Get a free mockup tailored to your business idea — no commitment.
            </p>
            <a href="#contact" className="px-10 py-5 bg-white text-blue-600 font-bold text-lg rounded-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-2xl inline-block animate-scale-in" style={{ animationDelay: '0.4s', opacity: 0 }}>
              Get My Free Mockup
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Let's Launch Your Digital Future</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to transform your business with smarter systems? Get a free consultation today.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-10 rounded-3xl shadow-2xl animate-scale-in" style={{ animationDelay: '0.2s', opacity: 0 }}>
              <form className="space-y-6" action="https://formspree.io/f/mpwkzenl" method="POST">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-center text-gray-600 mb-4 font-semibold">Connect with us</p>
                <div className="flex justify-center gap-4">
                  <a href="https://www.instagram.com/launchsite.digital/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-xl">
                    <Instagram className="w-6 h-6 text-white" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center space-y-6">
            <div className="flex gap-8 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors duration-300">Home</a>
              <a href="#solutions" className="hover:text-blue-400 transition-colors duration-300">Solutions</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors duration-300">Contact</a>
            </div>

            <div className="flex gap-6">
              <a href="https://www.instagram.com/launchsite.digital/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors duration-300 hover:scale-110 transform">
                <Instagram className="w-6 h-6" />
              </a>
            </div>

            <p className="text-gray-400 text-sm text-center">© 2025 LaunchSite Digital – All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
