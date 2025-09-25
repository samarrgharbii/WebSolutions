import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";

// Styles CSS intégrés
const styles = {
  section: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #000000 100%)',
    color: '#f8f8f8',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    position: 'relative',
    overflow: 'hidden',
    paddingTop: '80px',
    paddingBottom: '100px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    position: 'relative',
    zIndex: 2,
  },
  header: {
    textAlign: 'center',
    marginBottom: '70px',
  },
  title: {
    fontSize: '3.2rem',
    fontWeight: '800',
    marginBottom: '20px',
  },
  gradientText: {
    background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#b0b0b0',
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: '1.7',
  },
  postsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '40px',
  },
  postCard: {
    background: 'rgba(20, 20, 20, 0.5)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '20px',
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  postImage: {
    width: '100%',
    height: '200px',
    background: 'linear-gradient(135deg, #111827, #1f2937)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#00c6ff',
    fontSize: '3rem',
  },
  postContent: {
    padding: '32px',
  },
  postDate: {
    fontSize: '0.875rem',
    color: '#00c6ff',
    fontWeight: '600',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  postTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: '16px',
    lineHeight: '1.4',
  },
  postExcerpt: {
    color: '#c0c0c0',
    lineHeight: '1.7',
    marginBottom: '24px',
  },
  readMore: {
    color: '#00c6ff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  decoCircle: {
    position: 'absolute',
    borderRadius: '50%',
    zIndex: 1,
  },
};

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "Comment créer une application Flutter performante",
      date: "15 mars 2025",
      excerpt: "Découvrez les meilleures pratiques pour optimiser la performance de vos apps Flutter sur Android et iOS.",
      icon: "📱"
    },
    {
      id: 2,
      title: "Les tendances du web design en 2025",
      date: "02 mars 2025",
      excerpt: "Du glassmorphism au design minimaliste, explorez les tendances qui façonnent le web cette année.",
      icon: "🎨"
    },
    {
      id: 3,
      title: "Sécuriser votre API REST avec JWT et Node.js",
      date: "20 février 2025",
      excerpt: "Guide complet pour implémenter une authentification sécurisée dans vos applications backend.",
      icon: "🔒"
    },
    {
      id: 4,
      title: "Pourquoi choisir React pour votre prochain projet ?",
      date: "10 février 2025",
      excerpt: "Avantages, écosystème et cas d’usage concrets de la bibliothèque la plus populaire du web.",
      icon: "⚛️"
    },
    {
      id: 5,
      title: "UI/UX : concevoir pour l’accessibilité",
      date: "28 janvier 2025",
      excerpt: "Créer des interfaces inclusives n’est pas optionnel — c’est essentiel. Voici comment faire.",
      icon: "♿"
    },
    {
      id: 6,
      title: "Déploiement CI/CD avec GitHub Actions",
      date: "15 janvier 2025",
      excerpt: "Automatisez vos builds, tests et déploiements en quelques lignes de configuration.",
      icon: "🚀"
    }
  ];

  return (
    <AnimatedPage>
      <section style={styles.section}>
        {/* Décorations subtiles */}
        <div
          style={{
            ...styles.decoCircle,
            top: '100px',
            left: '7%',
            width: '100px',
            height: '100px',
            background: 'radial-gradient(circle, rgba(0,198,255,0.06) 0%, transparent 70%)',
          }}
        ></div>
        <div
          style={{
            ...styles.decoCircle,
            bottom: '150px',
            right: '9%',
            width: '130px',
            height: '130px',
            background: 'radial-gradient(circle, rgba(0,114,255,0.04) 0%, transparent 70%)',
          }}
        ></div>

        <div style={styles.container}>
          <div style={styles.header}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={styles.title}
            >
              <span style={styles.gradientText}>Blog</span> & Insights
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={styles.subtitle}
            >
              Conseils, tutoriels et réflexions sur le développement web, mobile et le design numérique.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={styles.postsGrid}
          >
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                style={styles.postCard}
              >
                <div style={styles.postImage}>
                  {post.icon}
                </div>
                <div style={styles.postContent}>
                  <div style={styles.postDate}>{post.date}</div>
                  <h2 style={styles.postTitle}>{post.title}</h2>
                  <p style={styles.postExcerpt}>{post.excerpt}</p>
                  <Link to={`/blog/${post.id}`} style={styles.readMore}>
                    Lire l’article →
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </AnimatedPage>
  );
}