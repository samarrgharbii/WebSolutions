import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";

// Styles réutilisables (CSS-in-JS)
const styles = {
  section: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0f0f 0%, #000000 100%)',
    color: '#ffffff',
    paddingTop: '80px',
    paddingBottom: '80px',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    position: 'relative',
    zIndex: 2,
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: '1.5rem',
    lineHeight: '1.1',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#a0a0a0',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto 4rem',
    lineHeight: '1.6',
  },
  formContainer: {
    background: 'rgba(20, 20, 20, 0.6)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    padding: '40px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
  },
  input: {
    width: '100%',
    backgroundColor: 'rgba(10, 10, 10, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '16px',
    fontSize: '16px',
    color: '#fff',
    marginBottom: '20px',
    outline: 'none',
  },
  textarea: {
    width: '100%',
    backgroundColor: 'rgba(10, 10, 10, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '16px',
    fontSize: '16px',
    color: '#fff',
    marginBottom: '20px',
    outline: 'none',
    resize: 'vertical',
    minHeight: '140px',
  },
  button: {
    width: '100%',
    background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    marginBottom: '24px',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#00c6ff',
    marginTop: '6px',
  },
  infoTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '4px',
  },
  infoText: {
    color: '#b0b0b0',
    fontSize: '1rem',
  },
  link: {
    color: '#00c6ff',
    textDecoration: 'none',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  deco1: {
    position: 'absolute',
    top: '100px',
    left: '5%',
    width: '100px',
    height: '100px',
    background: 'radial-gradient(circle, rgba(0,198,255,0.1) 0%, transparent 70%)',
    borderRadius: '50%',
  },
  deco2: {
    position: 'absolute',
    bottom: '100px',
    right: '5%',
    width: '140px',
    height: '140px',
    background: 'radial-gradient(circle, rgba(0,114,255,0.1) 0%, transparent 70%)',
    borderRadius: '50%',
  },
};

export default function Contact() {
  return (
    <AnimatedPage>
      <section style={styles.section}>
        {/* Décorations */}
        <div style={styles.deco1}></div>
        <div style={styles.deco2}></div>

        <div style={styles.container}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={styles.title}
          >
            Connectons-nous.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={styles.subtitle}
          >
            Une idée ? Un projet ? Écrivez-nous — nous créons ensemble.
          </motion.p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', marginTop: '40px' }}>
            {window.innerWidth >= 1024 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
                {/* Formulaire */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  style={styles.formContainer}
                >
                  <form>
                    <input type="text" placeholder="Votre nom" style={styles.input} />
                    <input type="email" placeholder="votre@email.com" style={styles.input} />
                    <textarea placeholder="Décrivez votre projet..." style={styles.textarea}></textarea>
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 198, 255, 0.4)' }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      style={styles.button}
                    >
                      Envoyer le message
                    </motion.button>
                  </form>
                </motion.div>

                {/* Informations */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div style={styles.infoItem}>
                    <div style={styles.dot}></div>
                    <div>
                      <div style={styles.infoTitle}>Email</div>
                      <div style={styles.infoText}>contact@websolutions.dev</div>
                    </div>
                  </div>

                  <div style={styles.infoItem}>
                    <div style={styles.dot}></div>
                    <div>
                      <div style={styles.infoTitle}>Téléphone</div>
                      <div style={styles.infoText}>+216 00 000 000</div>
                    </div>
                  </div>

                  <div style={styles.infoItem}>
                    <div style={styles.dot}></div>
                    <div>
                      <div style={styles.infoTitle}>Localisation</div>
                      <div style={styles.infoText}>Tunis, Tunisie</div>
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px', marginTop: '32px' }}>
                    <p style={{ color: '#a0a0a0', marginBottom: '16px' }}>
                      Disponible du lundi au vendredi, 9h–18h.
                    </p>
                    <Link to="/about" style={styles.link}>
                      Découvrir notre équipe
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Version mobile (stacked) */}
            {window.innerWidth < 1024 && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  style={styles.formContainer}
                >
                  <form>
                    <input type="text" placeholder="Votre nom" style={styles.input} />
                    <input type="email" placeholder="votre@email.com" style={styles.input} />
                    <textarea placeholder="Décrivez votre projet..." style={styles.textarea}></textarea>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      style={styles.button}
                    >
                      Envoyer
                    </motion.button>
                  </form>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div style={styles.infoItem}>
                    <div style={styles.dot}></div>
                    <div>
                      <div style={styles.infoTitle}>Email</div>
                      <div style={styles.infoText}>contact@websolutions.dev</div>
                    </div>
                  </div>
                  <div style={styles.infoItem}>
                    <div style={styles.dot}></div>
                    <div>
                      <div style={styles.infoTitle}>Téléphone</div>
                      <div style={styles.infoText}>+216 00 000 000</div>
                    </div>
                  </div>
                  <div style={styles.infoItem}>
                    <div style={styles.dot}></div>
                    <div>
                      <div style={styles.infoTitle}>Localisation</div>
                      <div style={styles.infoText}>Tunis, Tunisie</div>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}