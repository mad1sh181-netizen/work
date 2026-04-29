import { motion } from "framer-motion";

function About() {
  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        
        {/* Chap tomon: Rasm uchun 3D karta effekti */}
        <motion.div
          style={styles.imageCard}
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ rotateY: 15, rotateX: -5, scale: 1.02 }}
        >
          <img
            src="https://i.pinimg.com/1200x/12/6d/2f/126d2f14db216cf67014b110a3daa87e.jpg" // O'zingizning rasmingiz manzilini qo'ying
            alt="Men haqimda"
            style={styles.profileImg}
          />
          <div style={styles.imageOverlay} />
        </motion.div>

        {/* O'ng tomon: Matnlar va Ko'nikmalar */}
        <motion.div
          style={styles.textContainer}
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 style={styles.title}>Men Haqimda</h2>
          <p style={styles.description}>
            Men 3 yildan ortiq tajribaga ega Frontend dasturchiman. Doimo yangi texnologiyalarni 
            o'rganish va murakkab muammolarga kreativ yechimlar topishni yaxshi ko'raman. 
            Mening maqsadim — foydalanuvchilar uchun qulay va chiroyli raqamli tajribalar yaratish.
          </p>

          <h3 style={styles.skillTitle}>Asosiy ko'nikmalarim:</h3>
          <div style={styles.skillsGrid}>
            {["React", "Node.js", "Three.js", "TypeScript", "Next.js", "UI/UX"].map((skill, index) => (
              <motion.div
                key={skill}
                style={styles.skillBadge}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1, backgroundColor: "#6c63ff" }}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0b0f19",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
    padding: "50px 20px",
  },
  wrapper: {
    display: "grid",
    gridTemplateColumns: "1fr 1.2fr",
    gap: "60px",
    maxWidth: "1100px",
    alignItems: "center",
    perspective: "1000px", // 3D aylanish effekti uchun kerak
  },
  imageCard: {
    position: "relative",
    width: "100%",
    height: "500px",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
    cursor: "pointer",
    transformStyle: "preserve-3d",
    transition: "transform 0.5s ease",
  },
  profileImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  imageOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(11, 15, 25, 0.8), transparent)",
  },
  textContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  title: {
    fontSize: "3rem",
    fontWeight: "700",
    marginBottom: "20px",
    background: "linear-gradient(90deg, #00f2fe, #4facfe)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  description: {
    fontSize: "1.1rem",
    color: "#a0aec0",
    lineHeight: "1.8",
    marginBottom: "30px",
  },
  skillTitle: {
    fontSize: "1.3rem",
    marginBottom: "15px",
    color: "#fff",
  },
  skillsGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },
  skillBadge: {
    padding: "10px 20px",
    backgroundColor: "#1a1f33",
    borderRadius: "10px",
    fontSize: "0.95rem",
    color: "#fff",
    fontWeight: "500",
    border: "1px solid #2d3748",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
};

export default About;