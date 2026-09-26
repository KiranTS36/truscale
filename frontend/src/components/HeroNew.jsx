import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ArrowRight, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { heroData, counterData } from '../data/mock';
import { toast } from 'sonner';

export const HeroNew = () => {
  const [email, setEmail] = useState('');
  const [showForm, setShowForm] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    // Signature on-load animation sequence
    const sequence = async () => {
      await controls.start({ opacity: 1, y: 0 });
    };
    sequence();
  }, [controls]);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setShowForm(true);
      toast.success('Great! Let\'s get started', {
        description: 'Please fill in a few more details'
      });
    }
  };

  // Masked line-by-line reveal for title
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    })
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: 0.5 + i * 0.08,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{backgroundColor: '#0A0A0A'}}>
      {/* Animated gradient orbs with parallax */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
        style={{background: 'radial-gradient(circle, #2B4EFF 0%, transparent 70%)'}}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
        style={{background: 'radial-gradient(circle, #B8F000 0%, transparent 70%)'}}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                background: 'linear-gradient(135deg, rgba(43, 78, 255, 0.1) 0%, rgba(184, 240, 0, 0.1) 100%)',
                border: '1px solid rgba(43, 78, 255, 0.2)'
              }}
            >
              <Zap className="w-4 h-4" style={{color: '#B8F000'}} />
              <span className="text-sm font-semibold" style={{color: '#2B4EFF'}}>
                Operator-Led • AI-Powered
              </span>
            </motion.div>

            {/* Title with masked reveal */}
            <div className="space-y-2 overflow-hidden">
              <motion.h1 
                className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1]"
                style={{fontFamily: 'Poppins, sans-serif'}}
              >
                {heroData.title.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    variants={wordVariants}
                    className="inline-block mr-4"
                    style={{color: '#FFFFFF', perspective: '1000px'}}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>
              
              <motion.h1 
                className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1]"
                style={{fontFamily: 'Poppins, sans-serif'}}
              >
                {heroData.titleAccent.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    custom={i + 5}
                    initial="hidden"
                    animate="visible"
                    variants={wordVariants}
                    className="inline-block mr-4 gradient-text-multi"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="text-xl md:text-2xl leading-relaxed"
              style={{color: '#A8A8A8'}}
            >
              {heroData.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.8 }}
              className="text-lg"
              style={{color: '#6B6B6B'}}
            >
              {heroData.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Button
                size="lg"
                className="group text-white border-0 text-lg px-8 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #2B4EFF 0%, #1A3AE8 100%)',
                  boxShadow: '0 10px 40px rgba(43, 78, 255, 0.3)'
                }}
              >
                {heroData.cta}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  borderColor: '#B8F000',
                  color: '#B8F000',
                  background: 'transparent'
                }}
              >
                {heroData.secondaryCta}
              </Button>
            </motion.div>
          </div>

          {/* Right: Two-step lead form with kinetic entrance */}
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 50, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 2.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div 
              className="p-8 rounded-2xl backdrop-blur-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5" style={{color: '#B8F000'}} />
                <span className="font-semibold" style={{color: '#FFFFFF'}}>Free Growth Audit</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-2" style={{color: '#FFFFFF'}}>
                Get your $5K audit. Free.
              </h3>
              
              <p className="mb-6" style={{color: '#A8A8A8'}}>
                We'll audit your entire funnel and show you exactly where you're leaving money on the table.
              </p>

              {!showForm ? (
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 text-base rounded-xl"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF'
                    }}
                  />
                  
                  <Button
                    type="submit"
                    className="w-full h-12 text-base font-semibold rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, #B8F000 0%, #9ED800 100%)',
                      color: '#000000'
                    }}
                  >
                    Start Free Audit
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <Input
                    type="text"
                    placeholder="Company name"
                    className="h-12 text-base rounded-xl"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF'
                    }}
                  />
                  
                  <Input
                    type="text"
                    placeholder="Monthly revenue"
                    className="h-12 text-base rounded-xl"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF'
                    }}
                  />
                  
                  <Button
                    className="w-full h-12 text-base font-semibold rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, #B8F000 0%, #9ED800 100%)',
                      color: '#000000'
                    }}
                  >
                    Book My Audit
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              )}

              <div className="flex items-center gap-2 mt-4 pt-4" style={{borderTop: '1px solid rgba(255, 255, 255, 0.1)'}}>
                <TrendingUp className="w-4 h-4" style={{color: '#2B4EFF'}} />
                <span className="text-sm" style={{color: '#6B6B6B'}}>
                  47 brands scaled in last 6 months
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated counter strip */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12"
          style={{borderTop: '1px solid rgba(255, 255, 255, 0.1)'}}
        >
          {counterData.map((stat, index) => (
            <motion.div 
              key={index}
              className="text-center group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-4xl md:text-5xl font-black mb-2 gradient-text-multi" style={{fontFamily: 'Poppins, sans-serif'}}>
                <CountUp end={parseFloat(stat.value)} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-medium" style={{color: '#6B6B6B'}}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full flex items-start justify-center p-2" style={{border: '2px solid rgba(43, 78, 255, 0.5)'}}>
          <motion.div 
            className="w-1.5 h-2 rounded-full"
            style={{backgroundColor: '#2B4EFF'}}
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

// Simple CountUp component
const CountUp = ({ end, prefix = "", suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const duration = 2000;
    
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;
      
      if (progress < 1) {
        setCount(end * progress);
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end]);

  return <>{prefix}{count.toFixed(end < 10 ? 1 : 0)}{suffix}</>;
};