import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Users, Target, TrendingUp } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { icon: Award, label: 'Quality Standards', value: 'ISO' },
    { icon: Users, label: 'Growing Team', value: '10+' },
    { icon: Target, label: 'Active Markets', value: '2' },
    { icon: TrendingUp, label: 'Client Focus', value: '100%' },
  ];

  return (
    <section id="about" className="py-24 bg-[#0a1628]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            About <span className="text-[#d4af37]">Qavia LTD</span>
          </h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              Qavia LTD is an innovative project management and engineering consultancy registered in London, 
              United Kingdom. We are a dynamic, growing firm dedicated to delivering excellence across 
              international markets.
            </p>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              Currently expanding our operations into Saudi Arabia, we bring fresh perspectives and modern 
              approaches to project management and engineering consultancy. Our team combines technical 
              expertise with a commitment to building long-term partnerships with our clients.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              As a UK-registered consultancy with global ambitions, we pride ourselves on our client-focused 
              approach and dedication to quality. We leverage international best practices to deliver projects 
              with precision, innovation, and trust across the United Kingdom and the Middle East.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1746574155464-4595c5daa719?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzYyMTYzNTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Modern Architecture"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute inset-0 border-2 border-[#d4af37] rounded-lg transform translate-x-4 translate-y-4 -z-10"></div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d4af37]/10 rounded-full mb-4">
                <stat.icon className="text-[#d4af37]" size={32} />
              </div>
              <h3
                className="text-3xl md:text-4xl font-bold text-[#d4af37] mb-2"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {stat.value}
              </h3>
              <p className="text-white/70 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}