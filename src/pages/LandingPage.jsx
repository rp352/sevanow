import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, Calendar, ShieldCheck, Star, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';
import '../styles/landing.css';

const LandingPage = () => {
    return (
        <div className="pt-24 pb-20">
            {/* Hero Section */}
            <section className="relative px-6 md:px-12 text-center max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
                <div className="hero-glow"></div>

                <div className="animate-float mb-8">
                    <div className="inline-flex items-center justify-center p-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
                        <Mic className="w-12 h-12 text-cyan-400" />
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                    Book services. <br />
                    <span className="text-gradient">Just speak.</span>
                </h1>

                <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-10">
                    The AI-powered booking platform that understands your voice in any language.
                    Instant service, zero hassle.
                </p>

                <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                    <Link to="/booking">
                        <Button variant="primary" className="text-lg px-8 py-4">
                            Start Booking Now <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                    <Link to="/how-it-works">
                        <Button variant="secondary" className="text-lg px-8 py-4">
                            See How It Works
                        </Button>
                    </Link>
                </div>

                {/* Voice Visualization Demo */}
                <div className="mt-16 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 max-w-md w-full mx-auto">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                            <Mic className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div className="voice-wave flex-1 justify-center">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="voice-bar" style={{ animationDelay: `${i * 0.1}s` }}></div>
                            ))}
                        </div>
                    </div>
                    <p className="text-cyan-300 font-medium">"I need a plumber tomorrow at 5 PM."</p>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
                    Simple. Fast. <span className="text-accent">Intelligent.</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <GlassCard className="feature-card text-center" hoverEffect>
                        <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-6 text-blue-400">
                            <Mic className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">1. Describe Your Issue</h3>
                        <p className="text-slate-400">
                            Just speak or type what you need. Our AI understands context, urgency, and details instantly.
                        </p>
                    </GlassCard>

                    <GlassCard className="feature-card text-center" hoverEffect>
                        <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center mx-auto mb-6 text-cyan-400">
                            <Calendar className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">2. Auto-Scheduling</h3>
                        <p className="text-slate-400">
                            We extract dates, times, and locations automatically to suggest the perfect slots.
                        </p>
                    </GlassCard>

                    <GlassCard className="feature-card text-center" hoverEffect>
                        <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center mx-auto mb-6 text-purple-400">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">3. Verified Pros</h3>
                        <p className="text-slate-400">
                            Get matched with top-rated, background-checked professionals in your area.
                        </p>
                    </GlassCard>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-12 overflow-hidden">
                <h2 className="text-3xl font-bold text-center mb-12">Trusted by Thousands</h2>

                {/* Row 1 - Left */}
                <div className="marquee-container mb-8">
                    <div className="marquee-content">
                        {/* Duplicate items for seamless loop */}
                        {[...Array(2)].map((_, i) => (
                            <div key={i} className="flex gap-8">
                                <TestimonialCard name="Priya Sharma" service="Electrician" text="Booking was literary instant. I just said 'My lights are flickering' and a pro arrived in 2 hours." />
                                <TestimonialCard name="Rahul Verma" service="Plumbing" text="The voice recognition is insane. It understood my Hindi-English mix perfectly." />
                                <TestimonialCard name="Anjali Singh" service="Cleaning" text="Best app for busy people. No forms to fill, just talk and done." />
                                <TestimonialCard name="Vikram Malhotra" service="AC Repair" text="Saved me in the summer heat. Immediate booking confirmation." />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Row 2 - Right */}
                <div className="marquee-container">
                    <div className="marquee-content reverse">
                        {[...Array(2)].map((_, i) => (
                            <div key={i} className="flex gap-8">
                                <TestimonialCard name="Sneha Gupta" service="Painting" text="Quality service and very professional workflow. Loved the UI." />
                                <TestimonialCard name="Arjun Das" service="Carpentry" text="Fixed my door in no time. The AI got the details right away." />
                                <TestimonialCard name="Meera Patel" service="Gardening" text="Scheduled a gardener for the weekend just by speaking one sentence." />
                                <TestimonialCard name="Karan Johar" service="Home Salon" text="Seamless experience from start to finish. Highly recommended." />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6 text-center">
                <GlassCard className="max-w-4xl mx-auto py-16 px-6 bg-gradient-to-b from-white/5 to-transparent">
                    <h2 className="text-4xl font-bold mb-6">Ready to experience the future?</h2>
                    <Link to="/booking">
                        <Button variant="primary" className="text-lg px-10 py-5 shadow-2xl shadow-cyan-500/20">
                            Book a Service Now
                        </Button>
                    </Link>
                </GlassCard>
            </section>
        </div>
    );
};

const TestimonialCard = ({ name, service, text }) => (
    <GlassCard className="w-80 flex-shrink-0 p-5 bg-white/5 hover:bg-white/10">
        <div className="flex items-center gap-1 text-yellow-500 mb-3">
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
        </div>
        <p className="text-slate-300 mb-4 line-clamp-3">"{text}"</p>
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600"></div>
            <div>
                <h4 className="font-bold text-sm">{name}</h4>
                <p className="text-xs text-slate-500">{service}</p>
            </div>
        </div>
    </GlassCard>
);

export default LandingPage;
