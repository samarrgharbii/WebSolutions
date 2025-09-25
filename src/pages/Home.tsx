import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";

// Styles CSS intégrés (CSS-in-JS)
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
    paddingBottom: '120px',
  },
  heroTitle: {
    fontSize: '3.2rem',
    fontWeight: '800',
    lineHeight: '1.1',
    marginBottom: '24px',
    maxWidth: '900px',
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
    maxWidth: '650px',
    margin: '0 auto 40px',
    lineHeight: '1.7',
  },
  ctaGroup: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  primaryButton: {
    background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
    color: '#000',
    fontWeight: '600',
    padding: '14px 32px',
    borderRadius: '12px',
    textDecoration: 'none',
    display: 'inline-block',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    border: 'none',
    cursor: 'pointer',
  },
  secondaryButton: {
    background: 'transparent',
    color: '#f0f0f0',
    fontWeight: '600',
    padding: '14px 32px',
    borderRadius: '12px',
    textDecoration: 'none',
    display: 'inline-block',
    fontSize: '1rem',
    border: '1px solid rgba(255,255,255,0.15)',
    transition: 'all 0.3s ease',
  },
  servicesSection: {
    paddingTop: '100px',
    paddingBottom: '100px',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '60px',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px',
  },
  serviceCard: {
    background: 'rgba(20, 20, 20, 0.5)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '20px',
    padding: '32px',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  serviceTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    margin: '20px 0 16px',
    color: '#ffffff',
  },
  serviceDesc: {
    color: '#c0c0c0',
    lineHeight: '1.6',
  },
  whySection: {
    paddingTop: '80px',
    paddingBottom: '80px',
    background: 'rgba(10, 10, 10, 0.4)',
  },
  whyList: {
    maxWidth: '700px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  whyItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    padding: '20px',
    background: 'rgba(30, 30, 30, 0.5)',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  checkIcon: {
    color: '#00c6ff',
    marginTop: '4px',
    flexShrink: 0,
  },
  ctaFinal: {
    paddingTop: '100px',
    paddingBottom: '120px',
    textAlign: 'center',
    background: 'linear-gradient(135deg, rgba(0,198,255,0.05) 0%, rgba(0,114,255,0.03) 100%)',
  },
  ctaTitle: {
    fontSize: '2.8rem',
    fontWeight: '800',
    marginBottom: '24px',
  },
  ctaSubtitle: {
    fontSize: '1.2rem',
    color: '#b0b0b0',
    maxWidth: '600px',
    margin: '0 auto 40px',
  },
  decoCircle: {
    position: 'absolute',
    borderRadius: '50%',
    zIndex: 1,
  },
};

export default function Home() {
  return (
    <AnimatedPage>
      <section style={styles.section}>
        {/* Décorations subtiles */}
        <div
          style={{
            ...styles.decoCircle,
            top: '150px',
            left: '8%',
            width: '140px',
            height: '140px',
            background: 'radial-gradient(circle, rgba(0,198,255,0.08) 0%, transparent 70%)',
          }}
        ></div>
        <div
          style={{
            ...styles.decoCircle,
            bottom: '200px',
            right: '10%',
            width: '180px',
            height: '180px',
            background: 'radial-gradient(circle, rgba(0,114,255,0.06) 0%, transparent 70%)',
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
              Transformez votre idée en <span style={styles.heroGradientText}>expérience digitale</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={styles.heroSubtitle}
            >
              WebSolutions crée des applications web performantes, sécurisées et centrées utilisateur pour les entreprises ambitieuses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={styles.ctaGroup}
            >
              <Link to="/contact" style={styles.primaryButton}>
                Commencer un projet
              </Link>
              <Link to="/services" style={styles.secondaryButton}>
                Découvrir nos services
              </Link>
            </motion.div>
          </div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={styles.servicesSection}
          >
            <h2 style={styles.sectionTitle}>Nos services</h2>
            <div style={styles.servicesGrid}>
              {[
                { title: "Développement Web", desc: "Applications React, Next.js, Node.js, APIs sécurisées." },
                { title: "Design UI/UX", desc: "Interfaces intuitives, prototypes interactifs, tests utilisateurs." },
                { title: "Maintenance & SEO", desc: "Mises à jour, sécurité, référencement naturel, analytics." }
              ].map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                  style={styles.serviceCard}
                >
                  <div style={{ fontSize: '2.5rem' }}>🚀</div>
                  <h3 style={styles.serviceTitle}>{service.title}</h3>
                  <p style={styles.serviceDesc}>{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Pourquoi nous ? */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={styles.whySection}
          >
            <h2 style={{ ...styles.sectionTitle, color: '#ffffff' }}>Pourquoi nous choisir ?</h2>
            <div style={styles.whyList}>
              {[
                "✅ +5 ans d’expérience dans le développement web moderne",
                "⚡ Livraison rapide avec méthodologie agile et itérative",
                "🔒 Sécurité renforcée et conformité RGPD",
                "💡 Accompagnement stratégique de A à Z"
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={styles.whyItem}
                >
                  <span style={styles.checkIcon}>✓</span>
                  <span style={{ color: '#e0e0e0', fontSize: '1.05rem' }}>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Final */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={styles.ctaFinal}
          >
            <h2 style={styles.ctaTitle}>Prêt à lancer votre projet ?</h2>
            <p style={styles.ctaSubtitle}>
              Parlez-nous de votre idée. Nous vous offrons une consultation gratuite.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                style={{
                  background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
                  color: '#000',
                  fontWeight: '600',
                  padding: '16px 48px',
                  borderRadius: '14px',
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontSize: '1.1rem',
                }}
              >
                Contactez-nous →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </AnimatedPage>
  );
}