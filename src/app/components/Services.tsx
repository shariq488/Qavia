import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, HardHat, ClipboardCheck, TrendingUp } from 'lucide-react';

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
      icon: Briefcase,
      title: 'Project Management',
      description:
        'Comprehensive project management services ensuring seamless execution from planning to delivery with proven methodologies and expert oversight.',
    },
    {
      icon: HardHat,
      title: 'Engineering Consultancy',
      description:
        'Expert engineering consultancy services providing innovative solutions and technical expertise across all phases of your project development.',
    },
    {
      icon: ClipboardCheck,
      title: 'Construction Oversight',
      description:
        'Professional construction oversight ensuring quality, safety, and compliance throughout every stage of the building process.',
    },
    {
      icon: TrendingUp,
      title: 'Cost & Risk Management',
      description:
        'Strategic cost control and risk mitigation services to keep your projects on budget and minimize potential challenges.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#050b14]" ref={ref}>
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
            Our <span className="text-[#d4af37]">Services</span>
          </h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-8"></div>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            We offer a comprehensive range of services tailored to meet the unique needs of your projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group bg-[#0a1628] p-8 rounded-lg border border-[#d4af37]/20 hover:border-[#d4af37] transition-all duration-300 hover:shadow-xl hover:shadow-[#d4af37]/10"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d4af37]/10 rounded-lg mb-6 group-hover:bg-[#d4af37]/20 transition-colors">
                <service.icon className="text-[#d4af37]" size={32} />
              </div>
              <h3
                className="text-xl font-semibold text-white mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {service.title}
              </h3>
              <p className="text-white/70 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}