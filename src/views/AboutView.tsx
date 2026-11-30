import React from 'react';
import { ShieldCheck, Heart, Leaf, BookOpen, Sun, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export const AboutView: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-950">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80" 
            alt="PJ Alpacas Farm Pasture" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-amber-50 drop-shadow-lg mb-6">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 font-light drop-shadow-md">
            A family's journey from city living to ethical camelid farming in the beautiful Hood River Valley.
          </p>
        </motion.div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-24 space-y-32">
        
        {/* Content Section 1 - The Founders */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-900/30 text-amber-500 border border-amber-500/20 text-sm font-bold uppercase tracking-wider mb-2">
              <Users className="w-4 h-4" /> The Founders
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-amber-50 leading-tight">Meet Paul & Jane</h2>
            <div className="space-y-4 text-stone-300 text-lg font-light leading-relaxed">
              <p>
                In 2011, we left our corporate jobs in Portland with a dream of sustainable farming. We purchased 12 acres in the Hood River Valley, initially intending to grow cider apples. That all changed when we attended a local fiber festival and met our first Huacaya alpaca.
              </p>
              <p>
                We fell instantly in love with their gentle humming, curious personalities, and incredibly soft fleece. We started PJ Alpacas Farm with just three pregnant females and one guardian llama. 
              </p>
              <p>
                Today, our farm is home to over 30 happy animals, and we have successfully facilitated over 40 adoptions to loving families across the Pacific Northwest. We've dedicated our lives to learning everything there is to know about these magnificent creatures.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-stone-800 shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" alt="Paul and Jane" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-stone-900/90 border border-amber-500/30 p-6 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] max-w-xs backdrop-blur-xl z-20">
              <div className="flex items-center gap-3 text-amber-400 font-bold mb-2 text-lg">
                <Heart className="w-5 h-5 fill-amber-400" /> 15 Years of Care
              </div>
              <p className="text-sm text-stone-300 font-light">Dedicated to the ethical preservation of Suri and Huacaya genetics.</p>
            </div>
            <div className="absolute top-10 -right-6 w-full h-full bg-amber-900/20 rounded-3xl -z-0 blur-2xl"></div>
          </div>
        </motion.div>

        {/* Our Values Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="bg-stone-900/50 rounded-3xl p-10 md:p-16 border border-stone-800/50 relative overflow-hidden"
        >
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-amber-50 mb-4">Our Philosophy</h2>
            <p className="text-stone-400 text-lg max-w-2xl mx-auto">The core principles that guide our daily operations and long-term vision for the farm.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div variants={fadeUp} className="bg-stone-950 p-8 rounded-2xl border border-stone-800 shadow-lg hover:border-amber-500/30 transition-colors">
              <div className="w-14 h-14 bg-amber-900/30 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-stone-100 mb-3">Ethical Breeding</h3>
              <p className="text-stone-400 font-light leading-relaxed">
                We prioritize health, temperament, and genetic diversity over sheer fiber yield. Every breeding pair is carefully selected to improve the overall herd wellness.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="bg-stone-950 p-8 rounded-2xl border border-stone-800 shadow-lg hover:border-amber-500/30 transition-colors">
              <div className="w-14 h-14 bg-green-900/30 rounded-xl flex items-center justify-center mb-6">
                <Leaf className="w-7 h-7 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-stone-100 mb-3">Sustainable Farming</h3>
              <p className="text-stone-400 font-light leading-relaxed">
                Our pastures are rotated regularly, and we use alpaca beans (which make excellent natural fertilizer) to enrich our soil and local community gardens without harsh chemicals.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-stone-950 p-8 rounded-2xl border border-stone-800 shadow-lg hover:border-amber-500/30 transition-colors">
              <div className="w-14 h-14 bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-stone-100 mb-3">Community Education</h3>
              <p className="text-stone-400 font-light leading-relaxed">
                We believe in sharing our knowledge. From hosting fiber spinning workshops to mentoring new alpaca owners, education is at the heart of what we do.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* The Farm Grounds */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <div className="order-2 md:order-1 relative">
            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-stone-800 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=1000&q=80" alt="Alpacas grazing on the farm" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="space-y-6 order-1 md:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-900/30 text-amber-500 border border-amber-500/20 text-sm font-bold uppercase tracking-wider mb-2">
              <Sun className="w-4 h-4" /> The Property
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-amber-50 leading-tight">12 Acres of Paradise</h2>
            <div className="space-y-4 text-stone-300 text-lg font-light leading-relaxed">
              <p>
                Nestled in the shadow of Mount Hood, our farm provides the perfect climate for our herd. The cool mountain air and lush, irrigated pastures ensure our alpacas and llamas thrive year-round.
              </p>
              <p>
                Our facilities include specialized birthing stalls, a large shearing barn, and over three miles of secure fencing designed specifically for camelid safety. We welcome visitors to tour the grounds, meet the herd, and browse our on-site farm store where we sell raw fleece, spun yarn, and hand-knitted garments.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mission Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-stone-900 border border-stone-800 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-600 via-transparent to-transparent"></div>
          <ShieldCheck className="w-16 h-16 text-amber-500 mx-auto mb-6 relative z-10" />
          <h3 className="font-serif text-3xl font-bold text-amber-100 mb-6 relative z-10">Our Farm Mission</h3>
          <p className="text-stone-300 max-w-4xl mx-auto leading-relaxed relative z-10 text-xl md:text-2xl font-serif italic text-amber-50/80">
            "To raise healthy, well-socialized alpacas and llamas through gentle husbandry, providing high-quality fiber to local artisans, and placing our beloved animals into educated, fully-supported forever homes."
          </p>
        </motion.div>

        {/* Certifications & Memberships */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <h3 className="font-serif text-2xl font-bold text-amber-200 text-center mb-10 flex items-center justify-center gap-3">
            <Award className="w-6 h-6" /> Proud Members Of
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <motion.div variants={fadeUp} className="bg-stone-900 p-8 rounded-2xl border border-stone-800 flex flex-col items-center justify-center opacity-70 hover:opacity-100 transition-all hover:-translate-y-1 hover:border-stone-600 cursor-default">
              <div className="w-16 h-16 bg-stone-950 rounded-full mb-4 flex items-center justify-center shadow-inner">
                <span className="font-serif font-bold text-xl text-stone-600">AOA</span>
              </div>
              <span className="text-sm font-bold text-stone-300">Alpaca Owners Association</span>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-stone-900 p-8 rounded-2xl border border-stone-800 flex flex-col items-center justify-center opacity-70 hover:opacity-100 transition-all hover:-translate-y-1 hover:border-stone-600 cursor-default">
              <div className="w-16 h-16 bg-stone-950 rounded-full mb-4 flex items-center justify-center shadow-inner">
                <span className="font-serif font-bold text-xl text-stone-600">CGF</span>
              </div>
              <span className="text-sm font-bold text-stone-300">Columbia Gorge Fiber Guild</span>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-stone-900 p-8 rounded-2xl border border-stone-800 flex flex-col items-center justify-center opacity-70 hover:opacity-100 transition-all hover:-translate-y-1 hover:border-stone-600 cursor-default">
              <div className="w-16 h-16 bg-stone-950 rounded-full mb-4 flex items-center justify-center shadow-inner">
                <span className="font-serif font-bold text-xl text-stone-600">ODA</span>
              </div>
              <span className="text-sm font-bold text-stone-300">Oregon Dept. of Agriculture</span>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-stone-900 p-8 rounded-2xl border border-stone-800 flex flex-col items-center justify-center opacity-70 hover:opacity-100 transition-all hover:-translate-y-1 hover:border-stone-600 cursor-default">
               <div className="w-16 h-16 bg-stone-950 rounded-full mb-4 flex items-center justify-center shadow-inner">
                <span className="font-serif font-bold text-xl text-stone-600">CH®</span>
              </div>
              <span className="text-sm font-bold text-stone-300">Certified Humane®</span>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

