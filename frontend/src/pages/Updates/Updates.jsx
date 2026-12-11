import { handleImageError } from "../../config/images";
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  CheckCircle, 
  TrendingUp, 
  Building2, 
  Hammer, 
  Rocket,
  Mail,
  Filter
} from 'lucide-react'

const updatesData = [
  {
    id: 1,
    category: 'live',
    title: 'Sky Tower Residential Complex',
    location: 'Mumbai, India',
    description: 'Installing 12 high-speed elevators across 45 floors. Project is 65% complete with expected delivery in Q2 2025.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    progress: 65,
    status: 'In Progress',
    date: 'Jan 15, 2025',
    tags: ['Residential', 'High-Rise', 'Smart Elevators']
  },
  {
    id: 2,
    category: 'live',
    title: 'Metro Mall Modernization',
    location: 'Delhi, India',
    description: 'Upgrading 8 existing elevators with latest IoT technology and energy-efficient systems. 40% complete.',
    image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800',
    progress: 40,
    status: 'In Progress',
    date: 'Feb 1, 2025',
    tags: ['Commercial', 'Modernization', 'IoT']
  },
  {
    id: 3,
    category: 'completed',
    title: 'Tech Park Office Building',
    location: 'Bangalore, India',
    description: 'Successfully installed 20 destination control elevators with AI-powered traffic management system.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    progress: 100,
    status: 'Completed',
    date: 'Dec 20, 2024',
    tags: ['Commercial', 'Smart Building', 'AI']
  },
  {
    id: 4,
    category: 'completed',
    title: 'Grand Hotel Luxury Lifts',
    location: 'Goa, India',
    description: 'Premium panoramic elevators with glass cabins installed for 5-star hotel experience.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    progress: 100,
    status: 'Completed',
    date: 'Nov 15, 2024',
    tags: ['Hospitality', 'Luxury', 'Panoramic']
  },
  {
    id: 5,
    category: 'upcoming',
    title: 'Airport Terminal Expansion',
    location: 'Pune, India',
    description: 'Major contract signed for 30 high-capacity elevators and 15 escalators for new terminal building.',
    image: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800',
    progress: 0,
    status: 'Starting Soon',
    date: 'Mar 2025',
    tags: ['Infrastructure', 'Public', 'Large Scale']
  },
  {
    id: 6,
    category: 'upcoming',
    title: 'Smart City Initiative',
    location: 'Nagpur, India',
    description: 'Partnering with city development authority for integrated elevator solutions across 10 government buildings.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800',
    progress: 0,
    status: 'Planned',
    date: 'Q2 2025',
    tags: ['Government', 'Smart City', 'Sustainable']
  },
  {
    id: 7,
    category: 'news',
    title: 'New Manufacturing Facility',
    location: 'Nagpur, India',
    description: 'Lifton opens state-of-the-art manufacturing plant with 50,000 sq ft capacity, creating 200+ jobs.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
    progress: 100,
    status: 'Announcement',
    date: 'Jan 10, 2025',
    tags: ['Company', 'Expansion', 'Manufacturing']
  },
  {
    id: 8,
    category: 'news',
    title: 'ISO 9001:2025 Certification',
    location: 'All India',
    description: 'Lifton achieves latest quality management certification, reinforcing commitment to excellence.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
    progress: 100,
    status: 'Achievement',
    date: 'Dec 28, 2024',
    tags: ['Certification', 'Quality', 'Milestone']
  },
]

const categories = [
  { id: 'all', label: 'All Updates', icon: Filter },
  { id: 'live', label: 'Live Projects', icon: Hammer },
  { id: 'completed', label: 'Completed', icon: CheckCircle },
  { id: 'upcoming', label: 'Upcoming', icon: Rocket },
  { id: 'news', label: 'Company News', icon: TrendingUp },
]

const statusColors = {
  'In Progress': 'bg-blue-500',
  'Completed': 'bg-green-500',
  'Starting Soon': 'bg-amber-500',
  'Planned': 'bg-purple-500',
  'Announcement': 'bg-indigo-500',
  'Achievement': 'bg-emerald-500',
}

export default function Updates() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [email, setEmail] = useState('')

  const filteredUpdates = activeCategory === 'all' 
    ? updatesData 
    : updatesData.filter(update => update.category === activeCategory)

  const stats = [
    { label: 'Active Projects', value: '24', icon: Building2 },
    { label: 'Completed', value: '500+', icon: CheckCircle },
    { label: 'Cities Covered', value: '50+', icon: Calendar },
    { label: 'Happy Clients', value: '1000+', icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0040c1] to-[#002a80] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              🚀 Stay Updated with Lifton
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Latest Projects & <br />
              <span className="text-blue-200">Company Updates</span>
            </h1>
            <p className="text-lg lg:text-xl text-blue-100 max-w-2xl mb-8">
              Get exclusive insights into our ongoing projects, completed installations, 
              and upcoming developments. See how we're transforming vertical transportation.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-5"
                >
                  <stat.icon className="w-8 h-8 text-blue-200 mb-3" />
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-blue-200">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-[95px] z-30 bg-white/95 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20 py-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-medium whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? 'bg-[#0040c1] text-white shadow-lg shadow-blue-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Updates Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredUpdates.map((update, index) => (
              <motion.div
                key={update.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    onError={handleImageError}
                    loading="lazy"
                    src={update.image}
                    alt={update.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold text-white ${statusColors[update.status]}`}>
                      {update.status}
                    </span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 text-gray-700 capitalize">
                      {update.category}
                    </span>
                  </div>

                  {/* Progress Bar (for live projects) */}
                  {update.category === 'live' && (
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex justify-between text-xs text-white mb-2">
                        <span>Progress</span>
                        <span>{update.progress}%</span>
                      </div>
                      <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${update.progress}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-white rounded-full"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {update.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-blue-50 text-[#0040c1] text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0040c1] transition-colors">
                    {update.title}
                  </h3>

                  {/* Location & Date */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{update.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{update.date}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-6 line-clamp-3">
                    {update.description}
                  </p>

                  {/* CTA */}
                  <Link
                    to={`/updates/${update.id}`}
                    className="inline-flex items-center gap-2 text-[#0040c1] font-semibold text-[15px] group/link"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredUpdates.length === 0 && (
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No updates found</h3>
              <p className="text-gray-500">Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Mail className="w-12 h-12 text-[#0040c1] mx-auto mb-6" />
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Never Miss an Update
              </h2>
              <p className="text-gray-600 text-[16px] mb-8">
                Subscribe to our newsletter and get the latest project updates, 
                company news, and exclusive insights delivered to your inbox.
              </p>

              <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-[#0040c1] focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#0040c1] text-white font-semibold rounded-full hover:bg-[#003399] transition-colors flex items-center justify-center gap-2"
                >
                  Subscribe
                  {/* <ArrowForward className="w-5 h-5" /> */}
                </button>
              </form>

              <p className="text-sm text-gray-500 mt-4">
                📧 No spam, unsubscribe anytime
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-[#0040c1] text-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
                Join hundreds of satisfied clients who trust Lifton for their 
                elevator and lifting solutions. Let's build something amazing together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-[#0040c1] font-semibold rounded-full hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
                >
                  Get a Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/products"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors inline-flex items-center justify-center"
                >
                  View Products
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}