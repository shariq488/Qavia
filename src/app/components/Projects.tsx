import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const sectors = [
    {
      title: 'Infrastructure Development',
      category: 'Target Sector',
      image:
        'https://images.unsplash.com/photo-1770982400725-825fe938c830?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0JTIwaW5mcmFzdHJ1Y3R1cmUlMjBwcm9qZWN0fGVufDF8fHx8MTc3NjIxNzA1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Supporting major infrastructure and urban development projects',
    },
    {
      title: 'Commercial Real Estate',
      category: 'Target Sector',
      image:
        'https://images.unsplash.com/photo-1773892849970-64e651f5db9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzYXVkaSUyMG9mZmljZSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NjIxNzA1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Premium office towers and commercial developments',
    },
    {
      title: 'Mixed-Use Developments',
      category: 'Target Sector',
      image:
        'https://images.unsplash.com/photo-1773594795061-e32bd97e93f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXlhZGglMjBzYXVkaSUyMGFyYWJpYSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzc2MjE3MDU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Integrated communities combining residential, commercial, and retail',
    },
    {
      title: 'High-Rise Construction',
      category: 'Target Sector',
      image:
        'https://images.unsplash.com/photo-1720482229339-b727dae7062d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXVkaSUyMGFyYWJpYSUyMGNvbnN0cnVjdGlvbiUyMHRvd2VyfGVufDF8fHx8MTc3NjIxNzA1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Tower projects and vertical construction expertise',
    },
    {
      title: 'Luxury Hospitality',
      category: 'Target Sector',
      image:
        'https://images.unsplash.com/photo-1658844264961-a28db5dc3794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZWRkYWglMjBraW5nZG9tJTIwdG93ZXIlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzc2MjE3MDU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Five-star hotels and premium resort developments',
    },
    {
      title: 'Smart City Solutions',
      category: 'Target Sector',
      image:
        'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaXR5JTIwbmlnaHQlMjBza3lsaW5lfGVufDF8fHx8MTc3NjIxNzA1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Technology-integrated sustainable urban planning',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-[#0a1628]" ref={ref}>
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
            Target <span className="text-[#d4af37]">Sectors</span>
          </h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-8"></div>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Key sectors we're positioned to serve across the UK and Saudi Arabia
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <motion.div
              key={sector.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative overflow-hidden rounded-lg bg-[#050b14] border border-[#d4af37]/10 hover:border-[#d4af37]/30 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-[#050b14]/50 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-[#d4af37] text-[#0a1628] text-xs font-semibold rounded-full">
                    {sector.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3
                  className="text-xl font-semibold text-white mb-3 group-hover:text-[#d4af37] transition-colors"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {sector.title}
                </h3>
                <p className="text-white/70 text-sm mb-4">{sector.description}</p>
              </div>

              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-[#d4af37]/20 group-hover:border-[#d4af37] transition-colors"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}