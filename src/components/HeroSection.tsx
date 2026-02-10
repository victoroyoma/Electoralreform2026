import React from 'react';
import {
  Shield,
  Eye,
  Activity,
  Loader2,
  CheckCircle,
  Search,
  AlertTriangle,
  Sparkles } from
'lucide-react';
import { motion } from 'framer-motion';
interface HeroSectionProps {
  onLoadData: () => void;
  isLoading: boolean;
  isLoaded: boolean;
  onNavigate?: (page: string) => void;
}
export function HeroSection({
  onLoadData,
  isLoading,
  isLoaded,
  onNavigate
}: HeroSectionProps) {
  const handleNav = (page: string) => {
    if (onNavigate) onNavigate(page);
  };
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-blue-50/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50"></div>
      
      {/* Nigerian Flag Stripe */}
      <div className="absolute top-0 left-0 w-full h-1 flex z-10">
        <div className="w-1/3 h-full bg-gradient-to-r from-[#008751] to-[#00a65c]"></div>
        <div className="w-1/3 h-full bg-white shadow-inner"></div>
        <div className="w-1/3 h-full bg-gradient-to-l from-[#008751] to-[#00a65c]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 sm:py-28">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut"
          }}>

          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-700">Nigeria 2023 Elections</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6">
            <span className="bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 bg-clip-text text-transparent">
              ElectionWatch
            </span>
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-blue-600/80 mb-4">
            Real-Time Election Monitoring & Verification
          </p>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg mb-12 leading-relaxed">
            A transparent, accessible platform for tracking election results,
            verifying polling unit data, and detecting anomalies in real-time.
            <span className="text-gray-800 font-medium"> Empowering citizens with data they can trust.</span>
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12 w-full max-w-lg mx-auto sm:max-w-none">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNav('verify')}
              className="btn-success w-full sm:w-auto">

              <CheckCircle className="w-5 h-5 mr-2" />
              Verify Result
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNav('report')}
              className="btn-danger w-full sm:w-auto">

              <AlertTriangle className="w-5 h-5 mr-2" />
              Report Issue
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNav('results')}
              className="btn-secondary w-full sm:w-auto">

              <Search className="w-5 h-5 mr-2" />
              Search Database
            </motion.button>
          </div>

          {!isLoaded &&
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12">
              <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onLoadData}
              disabled={isLoading}
              className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed">

                {/* Pulse effect behind button */}
                {!isLoading &&
              <span className="absolute -inset-1 rounded-2xl bg-blue-400 opacity-20 group-hover:opacity-40 animate-pulse transition-opacity"></span>
              }

                {isLoading ?
              <>
                    <Loader2 className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" />
                    Loading Live Data...
                  </> :

              <>
                <Activity className="w-5 h-5 mr-2" />
                Enable Demo Data
              </>
              }
              </motion.button>
              <p className="mt-4 text-sm text-gray-500">
                Click to simulate live election data stream
              </p>
            </motion.div>
          }
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
          {[
          {
            icon: Shield,
            title: 'Tamper-Evident',
            desc: 'Blockchain-inspired verification ensures results cannot be altered once reported.',
            delay: 0.3,
            color: 'from-blue-500 to-blue-600',
            bgColor: 'bg-blue-50',
            iconColor: 'text-blue-600'
          },
          {
            icon: Eye,
            title: 'Accessible',
            desc: 'Built to WCAG AA standards, ensuring data is accessible to all citizens regardless of ability.',
            delay: 0.4,
            color: 'from-emerald-500 to-emerald-600',
            bgColor: 'bg-emerald-50',
            iconColor: 'text-emerald-600'
          },
          {
            icon: Activity,
            title: 'Live Data',
            desc: 'Real-time updates from over 176,000 polling units across the nation.',
            delay: 0.5,
            color: 'from-amber-500 to-orange-500',
            bgColor: 'bg-amber-50',
            iconColor: 'text-amber-600'
          }].
          map((feature, idx) =>
          <motion.div
            key={idx}
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{
              duration: 0.5,
              delay: feature.delay
            }}
            className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-soft hover:shadow-lg hover:border-gray-200 transition-all duration-300">

              <div className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}