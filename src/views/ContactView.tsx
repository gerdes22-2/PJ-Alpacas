import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { FAQS } from '../data/faqs';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'contact_messages'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error("Error sending message:", err);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-stone-950 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-amber-100 mb-6">Contact & Visit Us</h1>
          <p className="text-stone-300 text-lg">
            Have questions about adoption, want to book a private tour, or need support with your current herd? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* Contact Info & Hours */}
          <div className="space-y-8">
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 shadow-lg">
              <h3 className="font-serif text-2xl font-bold text-amber-200 mb-6 border-b border-stone-800 pb-4">Farm Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-200 mb-1">Location</h4>
                    <p className="text-stone-400 text-sm">1482 Pasture Lane<br />Hood River Valley, OR 97031</p>
                    <a href="#" className="text-amber-500 text-xs font-semibold hover:underline mt-1 inline-block">Get Directions</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-200 mb-1">Phone</h4>
                    <p className="text-stone-400 text-sm">Main Office: (541) 555-0198<br />Adopter Emergency Line provided in contract.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-200 mb-1">Email</h4>
                    <p className="text-stone-400 text-sm">info@pjalpacasfarm.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-200 mb-1">Visiting Hours</h4>
                    <p className="text-stone-400 text-sm">Wed - Sun: 9:00 AM - 5:00 PM<br />Closed Mon & Tue for pasture maintenance.<br /><span className="text-amber-500/80 mt-1 block">Tours must be booked in advance.</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 shadow-lg">
            <h3 className="font-serif text-2xl font-bold text-amber-200 mb-6 border-b border-stone-800 pb-4">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Name</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none text-sm" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Email</label>
                  <input required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none text-sm" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Subject</label>
                <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none text-sm">
                  <option>General Inquiry</option>
                  <option>Adoption Question</option>
                  <option>Farm Tour Booking</option>
                  <option>Fleece & Shop Orders</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Message</label>
                <textarea required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} rows={5} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none text-sm" />
              </div>

              {submitted && (
                <div className="bg-emerald-900/40 border border-emerald-500/50 rounded-lg p-3 flex items-center gap-2 text-emerald-400 text-sm">
                  <CheckCircle className="w-4 h-4" /> Message sent successfully! We'll be in touch soon.
                </div>
              )}

              <button disabled={isSubmitting} type="submit" className="w-full disabled:opacity-50 disabled:cursor-not-allowed bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-xl py-3.5 transition-colors shadow-lg flex items-center justify-center gap-2 mt-4">
                {isSubmitting ? 'Sending...' : 'Send Message'} {!isSubmitting && <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-amber-100 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.slice(0,6).map((faq, idx) => (
              <div key={idx} className="bg-stone-900 border border-stone-800 rounded-xl p-6">
                <div className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">{faq.category}</div>
                <h4 className="font-bold text-stone-200 mb-3">{faq.question}</h4>
                <p className="text-sm text-stone-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
