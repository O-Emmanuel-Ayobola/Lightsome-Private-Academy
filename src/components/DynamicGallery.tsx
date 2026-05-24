import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  Heart, 
  MessageCircle, 
  RefreshCw, 
  Filter, 
  Maximize2,
  Calendar,
  Share2
} from 'lucide-react';
import { galleryPosts } from '../data';
import { GalleryPost } from '../types';

export default function DynamicGallery() {
  const [posts, setPosts] = useState<GalleryPost[]>(galleryPosts);
  const [filterType, setFilterType] = useState<'all' | 'instagram' | 'facebook'>('all');
  const [categoryType, setCategoryType] = useState<'all' | 'sports' | 'academic' | 'community'>('all');
  const [isSyncing, setIsSyncing] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleSyncFeed = () => {
    setIsSyncing(true);
    setTimeout(() => {
      // Simulate adding a brand new post from API to indicate "keeps fresh"
      const newPost: GalleryPost = {
        id: `g-${Date.now()}`,
        platform: Math.random() > 0.5 ? 'instagram' : 'facebook',
        type: 'sports',
        caption: `Live from the LPA Field! ⚽ High School varsity starts their first playoff round. Stadium volume is soaring! #BlueCrests #LPAAthletics #PlayToWin`,
        likes: Math.floor(Math.random() * 100) + 50,
        comments: Math.floor(Math.random() * 15) + 3,
        date: 'Just now',
        image: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&q=80&w=600'
      };
      setPosts(prev => [newPost, ...prev]);
      setIsSyncing(false);
    }, 1200);
  };

  const handleLikePost = (id: string) => {
    const isAlreadyLiked = likedPosts[id];
    setLikedPosts(prev => ({ ...prev, [id]: !isAlreadyLiked }));
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          likes: isAlreadyLiked ? p.likes - 1 : p.likes + 1
        };
      }
      return p;
    }));
  };

  const filteredPosts = posts.filter(post => {
    const matchPlatform = filterType === 'all' || post.platform === filterType;
    const matchCategory = categoryType === 'all' || post.type === categoryType;
    return matchPlatform && matchCategory;
  });

  return (
    <div id="school-life-gallery" className="bg-brand-rich py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-gold font-bold block mb-3">
              #LPA_VIBE Live Feed
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Fresh Campus Snapshots
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Witness our student community, laboratories, arts productions, and track championships through direct real-time automated social channels.
            </p>
          </div>

          {/* Sync feed trigger */}
          <button
            id="sync-gallery-btn"
            onClick={handleSyncFeed}
            disabled={isSyncing}
            className="flex items-center space-x-2.5 px-5 py-3 rounded-xl bg-brand-navy border border-brand-royal/30 text-xs font-bold text-white hover:text-brand-gold hover:border-brand-gold/40 transition-colors disabled:opacity-55 cursor-pointer flex-shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin text-brand-gold' : ''}`} />
            <span>{isSyncing ? 'Syncing Feeds...' : 'Refresh Social Stream'}</span>
          </button>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pb-6 border-b border-brand-royal/15 mb-8">
          
          {/* Sub Categories Tabs */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'academic', 'sports', 'community'] as const).map(cat => (
              <button
                id={`cat-gallery-${cat}`}
                key={cat}
                onClick={() => setCategoryType(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                  categoryType === cat
                    ? 'bg-brand-gold text-brand-rich font-bold'
                    : 'bg-brand-navy/60 text-gray-300 border border-brand-royal/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Platform Filters */}
          <div className="flex items-center space-x-2 bg-brand-navy p-1 rounded-lg border border-brand-royal/25">
            <button
              id="platform-all-btn"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                filterType === 'all' ? 'bg-brand-royal text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              All Channels
            </button>
            <button
              id="platform-insta-btn"
              onClick={() => setFilterType('instagram')}
              className={`p-1 px-2.5 rounded text-[11px] font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer ${
                filterType === 'instagram' ? 'bg-amber-500/20 text-brand-gold' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Insta</span>
            </button>
            <button
              id="platform-fb-btn"
              onClick={() => setFilterType('facebook')}
              className={`p-1 px-2.5 rounded text-[11px] font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer ${
                filterType === 'facebook' ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Facebook className="w-3.5 h-3.5" />
              <span>Facebook</span>
            </button>
          </div>

        </div>

        {/* Stream Grid representing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredPosts.map((post) => {
              const isLiked = likedPosts[post.id];
              return (
                <motion.div
                  id={`gallery-post-card-${post.id}`}
                  key={post.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-brand-navy rounded-xl overflow-hidden border border-brand-royal/15 flex flex-col group relative"
                >
                  
                  {/* Photo Section */}
                  <div className="relative aspect-4/3 overflow-hidden bg-brand-rich">
                    <img 
                      src={post.image} 
                      alt={post.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Platform Tag overlay */}
                    <div className="absolute top-3 left-3 flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-brand-rich/80 backdrop-blur-md border border-white/10 text-white shadow">
                      {post.platform === 'instagram' ? (
                        <Instagram className="w-3.5 h-3.5 text-brand-gold" />
                      ) : (
                        <Facebook className="w-3.5 h-3.5 text-blue-400" />
                      )}
                      <span>{post.platform}</span>
                    </div>

                    {/* Pop out action */}
                    <button
                      id={`gallery-view-btn-${post.id}`}
                      onClick={() => setSelectedImage(post.image)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-brand-rich/80 backdrop-blur-md border border-white/10 text-white hover:text-brand-gold hover:scale-105 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                      title="Enlarge Campus Snapshot Photograph"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Context Section */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[9px] text-gray-400 space-x-1.5 mb-2.5">
                        <span className="bg-brand-royal/20 px-2 py-0.5 rounded text-white font-bold uppercase tracking-wide">
                          {post.type}
                        </span>
                        <span>{post.date}</span>
                      </div>
                      <p className="text-gray-300 text-xs leading-relaxed line-clamp-3 mb-4">
                        {post.caption}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-brand-royal/10 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {/* Like Button */}
                        <button
                          id={`like-post-btn-${post.id}`}
                          onClick={() => handleLikePost(post.id)}
                          className="flex items-center space-x-1.5 text-xs text-gray-400 hover:text-rose-400 transition-colors cursor-pointer"
                        >
                          <Heart className={`w-4 h-4 transition-transform ${isLiked ? 'fill-rose-500 text-rose-500 scale-110' : ''}`} />
                          <span className="font-mono font-bold">{post.likes}</span>
                        </button>
                        
                        {/* Comment Button */}
                        <div className="flex items-center space-x-1.5 text-xs text-gray-400">
                          <MessageCircle className="w-4 h-4" />
                          <span className="font-mono font-bold">{post.comments}</span>
                        </div>
                      </div>

                      <button
                        id={`share-gallery-${post.id}`}
                        className="text-gray-400 hover:text-brand-gold p-1.5 transition-colors cursor-pointer"
                        title="Share Post Link"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Modal display for picture enlarger */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              id="image-enlarger-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-brand-rich/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-brand-gold/30 bg-brand-navy shadow-2xl relative"
                onClick={e => e.stopPropagation()}
              >
                <img 
                  src={selectedImage} 
                  alt="Enlarged Campus Event View" 
                  className="max-w-full max-h-[80vh] object-contain"
                  referrerPolicy="no-referrer"
                />
                
                <button
                  id="close-enlarger-modal"
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-brand-rich/80 hover:bg-brand-rich text-white p-2.5 rounded-full border border-white/10 cursor-pointer"
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
