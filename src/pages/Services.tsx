import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";

// Styles CSS intégrés (inchangés)
const styles = {
  section: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #000000 100%)',
    color: '#f8f8f8',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 24px',
    position: 'relative',
    zIndex: 2,
  },
  hero: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    paddingTop: '100px',
    paddingBottom: '80px',
  },
  heroTitle: {
    fontSize: '3.2rem',
    fontWeight: '800',
    lineHeight: '1.1',
    marginBottom: '20px',
  },
  heroGradientText: {
    background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    color: '#b0b0b0',
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: '1.7',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '40px',
    marginBottom: '100px',
  },
  serviceCard: {
    background: 'rgba(20, 20, 20, 0.5)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '24px',
    padding: '40px 32px',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  serviceIcon: {
    fontSize: '2.8rem',
    marginBottom: '24px',
    color: '#00c6ff',
  },
  serviceTitle: {
    fontSize: '1.75rem',
    fontWeight: '700',
    margin: '0 0 16px',
    color: '#ffffff',
  },
  serviceDesc: {
    color: '#c0c0c0',
    lineHeight: '1.7',
    marginBottom: '24px',
  },
  serviceFeatures: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    textAlign: 'left',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    marginBottom: '12px',
    fontSize: '0.95rem',
    color: '#d0d0d0',
  },
  check: {
    color: '#00c6ff',
    marginTop: '4px',
    flexShrink: 0,
  },
  ctaSection: {
    textAlign: 'center',
    paddingTop: '60px',
    paddingBottom: '100px',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    fontWeight: '800',
    marginBottom: '20px',
  },
  ctaSubtitle: {
    fontSize: '1.15rem',
    color: '#b0b0b0',
    maxWidth: '600px',
    margin: '0 auto 32px',
  },
  ctaButton: {
    background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
    color: '#000',
    fontWeight: '600',
    padding: '16px 48px',
    borderRadius: '14px',
    textDecoration: 'none',
    display: 'inline-block',
    fontSize: '1.1rem',
    transition: 'all 0.3s ease',
  },
  decoCircle: {
    position: 'absolute',
    borderRadius: '50%',
    zIndex: 1,
  },
};

export default function Services() {
  const services = [
    {
      title: "Développement Web",
      icon: "🌐",
      desc: "Applications web modernes, performantes et sécurisées.",
      features: [
        "React, Next.js, TypeScript",
        "API REST / GraphQL",
        "Déploiement CI/CD",
        "Tests automatisés"
      ]
    },
    {
      title: "Design UI/UX",
      icon: "🎨",
      desc: "Interfaces intuitives centrées utilisateur.",
      features: [
        "Audit d’expérience",
        "Wireframes & prototypes",
        "Design système",
        "Tests utilisateurs"
      ]
    },
    {
      title: "Développement Mobile",
      icon: "📱",
      desc: "Applications natives et cross-platform avec Flutter.",
      features: [
        "Flutter & Dart",
        "Android natif (Kotlin)",
        "Publication sur Play Store",
        "Mises à jour & maintenance"
      ]
    }
  ];

  return (
    <AnimatedPage>
      <section style={styles.section}>
        {/* Décorations subtiles */}
        <div
          style={{
            ...styles.decoCircle,
            top: '120px',
            left: '6%',
            width: '120px',
            height: '120px',
            background: 'radial-gradient(circle, rgba(0,198,255,0.07) 0%, transparent 70%)',
          }}
        ></div>
        <div
          style={{
            ...styles.decoCircle,
            bottom: '180px',
            right: '8%',
            width: '160px',
            height: '160px',
            background: 'radial-gradient(circle, rgba(0,114,255,0.05) 0%, transparent 70%)',
          }}
        ></div>

        <div style={styles.container}>
          {/* Hero */}
          <div style={styles.hero}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={styles.heroTitle}
            >
              Nos <span style={styles.heroGradientText}>services</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={styles.heroSubtitle}
            >
              Des solutions complètes, de la conception à la livraison, pour propulser votre présence digitale.
            </motion.p>
          </div>

          {/* Cartes de services */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={styles.servicesGrid}
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -12, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4)' }}
                style={styles.serviceCard}
              >
                <div style={styles.serviceIcon}>{service.icon}</div>
                <h3 style={styles.serviceTitle}>{service.title}</h3>
                <p style={styles.serviceDesc}>{service.desc}</p>
                <ul style={styles.serviceFeatures}>
                  {service.features.map((feature, j) => (
                    <li key={j} style={styles.featureItem}>
                      <span style={styles.check}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA finale */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={styles.ctaSection}
          >
            <h2 style={styles.ctaTitle}>Prêt à démarrer ?</h2>
            <p style={styles.ctaSubtitle}>
              Discutons de votre projet. Nous vous répondons sous 24h.
            </p>
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/contact" style={styles.ctaButton}>
                Contactez-nous →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </AnimatedPage>
  );
}