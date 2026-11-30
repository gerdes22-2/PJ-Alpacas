import React from 'react';
import { BLOG_POSTS, UPCOMING_EVENTS } from '../data/blog';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';

export const BlogView: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-950 py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-amber-100 mb-6">The Barn Dispatch</h1>
          <p className="text-stone-300 text-lg">
            Stay updated with seasonal farm news, shearing schedules, baby cria announcements, and upcoming community events in the pastures.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Blog Feed */}
          <div className="lg:col-span-2 space-y-10">
            <h2 className="font-serif text-2xl font-bold text-amber-200 border-b border-stone-800 pb-4">Latest Farm News</h2>
            
            {BLOG_POSTS.map(post => (
              <article key={post.id} className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden hover:border-stone-700 transition-colors shadow-lg group">
                <div className="aspect-video overflow-hidden">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider mb-4">
                    <span className="text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-stone-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                  </div>
                  
                  <h3 className="font-serif text-2xl font-bold text-stone-100 mb-3">{post.title}</h3>
                  <p className="text-stone-400 text-sm mb-6 line-clamp-2">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-stone-800">
                    <div className="text-sm">
                      <span className="text-stone-300 font-medium">By {post.author}</span>
                      <span className="text-stone-500 mx-2">•</span>
                      <span className="text-stone-500">{post.date}</span>
                    </div>
                    <button className="text-amber-500 hover:text-amber-400 font-bold text-sm flex items-center gap-1">
                      Read Post <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            {/* Events Widget */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-lg">
              <h3 className="font-serif text-xl font-bold text-amber-200 mb-6 border-b border-stone-800 pb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-500" />
                Upcoming Events
              </h3>
              
              <div className="space-y-6">
                {UPCOMING_EVENTS.map(event => (
                  <div key={event.id} className="group">
                    <div className="text-amber-500 text-sm font-bold mb-1">{event.date}</div>
                    <h4 className="text-stone-200 font-bold mb-2 group-hover:text-amber-100 transition-colors">{event.title}</h4>
                    <div className="text-xs text-stone-400 flex items-start gap-1.5 mb-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-stone-500" />
                      <span>{event.location}</span>
                    </div>
                    <p className="text-xs text-stone-400 mb-2">{event.desc}</p>
                    <div className="text-xs font-bold text-emerald-400 bg-emerald-400/10 inline-block px-2 py-1 rounded">
                      {event.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Widget */}
            <div className="bg-amber-950/20 border border-amber-900/50 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-amber-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📫</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-amber-100 mb-2">Subscribe to Updates</h3>
              <p className="text-xs text-stone-400 mb-4">Get the latest news on adoptions, cria births, and fleece sales directly in your inbox.</p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
                <input type="email" placeholder="Your email address" className="w-full bg-stone-950 border border-stone-700 rounded-lg p-2.5 text-sm text-stone-200 focus:border-amber-500 focus:outline-none text-center" />
                <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg py-2.5 text-sm transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
