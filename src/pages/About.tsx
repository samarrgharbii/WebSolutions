import { motion } from "framer-motion";
import AnimatedPage from "../components/AnimatedPage";

// Styles CSS intégrés (CSS-in-JS)
const styles = {
  section: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #000000 100%)',
    color: '#f5f5f5',
    paddingTop: '80px',
    paddingBottom: '100px',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    position: 'relative',
    zIndex: 2,
  },
  hero: {
    textAlign: 'center',
    marginBottom: '80px',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    lineHeight: '1.1',
    marginBottom: '20px',
    background: 'linear-gradient(90deg, #ffffff 0%, #b0b0b0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    color: '#a0a0a0',
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: '1.7',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '60px',
  },
  card: {
    background: 'rgba(20, 20, 20, 0.5)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: '24px',
    padding: '40px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
  },
  cardTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '24px',
    color: '#ffffff',
  },
  cardText: {
    fontSize: '1.05rem',
    color: '#d0d0d0',
    lineHeight: '1.7',
    marginBottom: '24px',
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '24px',
    marginTop: '30px',
  },
  teamMember: {
    textAlign: 'center',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #1a1a1a, #2a2a2a)',
    margin: '0 auto 12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    color: '#00c6ff',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  memberName: {
    fontWeight: '600',
    fontSize: '0.95rem',
    color: '#ffffff',
  },
  memberRole: {
    fontSize: '0.85rem',
    color: '#a0a0a0',
  },
  decoDot: {
    position: 'absolute',
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(0,198,255,0.08) 0%, transparent 70%)',
    zIndex: 1,
  },
};

export default function About() {
  return (
    <AnimatedPage>
      <section style={styles.section}>
        {/* Décorations subtiles */}
        <div style={{ ...styles.decoDot, top: '120px', left: '8%' }}></div>
        <div style={{ ...styles.decoDot, bottom: '150px', right: '10%', transform: 'scale(1.3)' }}></div>

        <div style={styles.container}>
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={styles.hero}
          >
            <h1 style={styles.heroTitle}>À propos de WebSolutions</h1>
            <p style={styles.heroSubtitle}>
              Une agence digitale passionnée par l’innovation, la performance et l’expérience utilisateur.
            </p>
          </motion.div>

          {/* Contenu */}
          <div style={styles.contentGrid}>
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              style={styles.card}
            >
              <h2 style={styles.cardTitle}>Notre mission</h2>
              <p style={styles.cardText}>
                Créer des solutions web qui allient esthétique, fonctionnalité et performance.  
                Nous croyons que chaque projet mérite une approche sur mesure, centrée sur les besoins réels de nos clients.
              </p>
            </motion.div>

            {/* Valeurs */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              style={styles.card}
            >
              <h2 style={styles.cardTitle}>Nos valeurs</h2>
              <p style={styles.cardText}>
                <strong>Excellence</strong> — Qualité dans chaque ligne de code.  
                <strong>Transparence</strong> — Communication claire et honnête.  
                <strong>Innovation</strong> — Technologies modernes, approches audacieuses.  
                <strong>Partenariat</strong> — Votre succès est notre priorité.
              </p>
            </motion.div>

            {/* Équipe */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              style={styles.card}
            >
              <h2 style={styles.cardTitle}>Notre équipe</h2>
              <p style={styles.cardText}>
                Des passionnés du web, designers, développeurs et chefs de projet, unis par une même ambition : créer l’excellence numérique.
              </p>

              <div style={styles.teamGrid}>
                {[
                  { name: "samar", role: "Lead Dev" },
                  { name: "Samar", role: "UI/UX" },
                  { name: "Samar", role: "DevOps" },
                  { name: "Samar", role: "Product" }
                ].map((member, i) => (
                  <div key={i} style={styles.teamMember}>
                    <div style={styles.avatar}>👨‍💻</div>
                    <div style={styles.memberName}>{member.name}</div>
                    <div style={styles.memberRole}>{member.role}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}