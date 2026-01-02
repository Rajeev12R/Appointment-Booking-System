import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    Calendar,
    Shield,
    Activity,
    ArrowRight,
    CheckCircle,
    Users,
    Stethoscope,
    Heart,
    Star,
    Clock,
    Menu,
    X
} from 'lucide-react'

const Home = () => {
    const [scrolled, setScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">

            {/* Navbar */}
            <nav
                className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg py-3' : 'bg-transparent py-6'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
                                <Activity className="w-6 h-6 text-white" />
                            </div>
                            <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
                                Liven
                            </span>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#features" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Features</a>
                            <a href="#how-it-works" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">How it works</a>
                            <a href="#testimonials" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Stories</a>
                        </div>

                        <div className="hidden md:flex items-center space-x-4">
                            <Link
                                to="/login"
                                className="text-slate-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-slate-100 transition-all"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/register"
                                className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-slate-800 transition-all hover:shadow-xl hover:shadow-slate-500/20 transform hover:-translate-y-0.5 active:scale-95"
                            >
                                Get Started
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 p-4 flex flex-col space-y-4 md:hidden animate-in slide-in-from-top-2">
                        <a href="#features" className="text-slate-600 font-medium p-2">Features</a>
                        <a href="#how-it-works" className="text-slate-600 font-medium p-2">How it works</a>
                        <Link to="/login" className="text-center text-slate-700 font-medium p-2 border border-slate-200 rounded-lg">Sign In</Link>
                        <Link to="/register" className="text-center bg-blue-600 text-white font-medium p-2 rounded-lg shadow-lg shadow-blue-500/30">Get Started</Link>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px] mix-blend-multiply animate-blob"></div>
                <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-[500px] h-[500px] bg-purple-400/20 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-100/40 rounded-full blur-[100px] -z-10"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8 animate-fade-in-up">
                                <span className="flex h-2 w-2 relative mr-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                <span className="text-sm font-medium text-slate-600">Now accepting new patients</span>
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                                Healthcare that <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                                    puts you first
                                </span>
                            </h1>

                            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                Experience a new era of medical care. Book appointments instantly, access your records securely, and connect with world-class specialists—all from one beautiful platform.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <Link
                                    to="/register"
                                    className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1 flex items-center justify-center"
                                >
                                    Book Your Visit <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                                <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-full border border-slate-200 shadow-sm hover:border-slate-300 transition-colors w-full sm:w-auto justify-center">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                                                <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="text-sm font-medium text-slate-600">
                                        <span className="text-slate-900 font-bold">2k+</span> joined today
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative lg:h-[600px] flex items-center justify-center">
                            {/* Main Floating Image Card */}
                            <div className="relative z-20 w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-slate-100 p-4 transform rotate-2 hover:rotate-0 transition-all duration-500">
                                <img
                                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                    alt="Doctor with patient"
                                    className="w-full h-80 object-cover rounded-2xl mb-4"
                                />
                                <div className="flex items-center justify-between px-2 pb-2">
                                    <div>
                                        <h3 className="font-bold text-slate-900">Dr. Sarah Smith</h3>
                                        <p className="text-sm text-slate-500">Cardiologist • Top Rated</p>
                                    </div>
                                    <div className="flex items-center text-yellow-500">
                                        <Star className="w-5 h-5 fill-current" />
                                        <span className="ml-1 font-bold text-slate-900">4.9</span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Element 1 - Appointment Card */}
                            <div className="absolute top-20 -left-12 z-30 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-green-100 rounded-xl">
                                        <CheckCircle className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</p>
                                        <p className="text-sm font-bold text-slate-900">Appointment Confirmed</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Element 2 - Heart Rate */}
                            <div className="absolute bottom-32 -right-8 z-30 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 animate-float animation-delay-2000">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-red-100 rounded-xl">
                                        <Heart className="w-6 h-6 text-red-600 fill-red-600 animate-pulse" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-slate-900">98 <span className="text-sm text-slate-500 font-normal">bpm</span></p>
                                        <div className="w-24 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                                            <div className="w-[80%] h-full bg-red-500 rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <section id="features" className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-purple-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Features</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Everything you need to manage your well-being</h3>
                        <p className="text-lg text-slate-600">From scheduling to records, we've streamlined the entire healthcare experience so you can focus on what matters most—your health.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Calendar className="w-8 h-8 text-blue-600" />,
                                title: "Smart Scheduling",
                                desc: "Book appointments with ease. Our smart system finds the best slots for you and sends automated reminders.",
                                color: "bg-blue-50"
                            },
                            {
                                icon: <Shield className="w-8 h-8 text-indigo-600" />,
                                title: "Secure Records",
                                desc: "Your medical history, accessible only to you and your doctors. Encrypted with bank-grade security.",
                                color: "bg-indigo-50"
                            },
                            {
                                icon: <Stethoscope className="w-8 h-8 text-purple-600" />,
                                title: "Top Specialists",
                                desc: "Browse detailed profiles of verified doctors. Read reviews and choose the best care for your needs.",
                                color: "bg-purple-50"
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
                                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    {feature.icon}
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                                <div className="mt-6 flex items-center text-blue-600 font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        {[
                            { label: "Active Patients", value: "50k+" },
                            { label: "Verified Doctors", value: "2.5k+" },
                            { label: "Monthly Visits", value: "120k" },
                            { label: "Patient Satisfaction", value: "99%" },
                        ].map((stat, idx) => (
                            <div key={idx}>
                                <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-slate-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] p-12 md:p-20 shadow-2xl shadow-blue-900/20 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to prioritize your health?</h2>
                        <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                            Join thousands of users who have already transformed their healthcare experience with Liven.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/register"
                                className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-blue-50 transition-all hover:shadow-lg transform hover:-translate-y-1"
                            >
                                Create Free Account
                            </Link>
                            <Link
                                to="/login"
                                className="px-8 py-4 bg-blue-700 text-white border border-blue-500 rounded-full font-bold text-lg hover:bg-blue-600 transition-all"
                            >
                                Login to Portal
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center space-x-2 mb-6">
                                <div className="bg-blue-600 p-1.5 rounded-lg">
                                    <Activity className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-bold text-slate-900">Liven</span>
                            </div>
                            <p className="text-slate-500 leading-relaxed mb-6">
                                Making healthcare accessible, secure, and efficient for everyone.
                            </p>
                            <div className="flex space-x-4">
                                {/* Social Icons Placeholder */}
                                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer">
                                    <span className="sr-only">Twitter</span>
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                                </div>
                                {/* Add more icons similarly */}
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Product</h4>
                            <ul className="space-y-4 text-slate-500">
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">For Doctors</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Security</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Company</h4>
                            <ul className="space-y-4 text-slate-500">
                                <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
                            <ul className="space-y-4 text-slate-500">
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Cookie Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
                        <div>© {new Date().getFullYear()} Liven Healthcare Inc. All rights reserved.</div>
                        <div className="mt-4 md:mt-0 flex space-x-6">
                            <a href="#" className="hover:text-slate-600">Accessibility</a>
                            <a href="#" className="hover:text-slate-600">Sitemap</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home
