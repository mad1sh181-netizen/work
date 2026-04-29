import { motion } from "framer-motion";

function Home() {
  return (
    <div style={styles.container}>
      {/* Orqa fondagi harakatlanuvchi blur doiralar */}
      <motion.div
        style={styles.circle1}
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        style={styles.circle2}
        animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 40, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />

      <div style={styles.content}>
        {/* Yuqoridan pastga tushuvchi sarlavha */}
        <motion.h1
          style={styles.title}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Salom, Men <span style={styles.gradientText}>Dasturchiman</span>
        </motion.h1>

        {/* Sekin ko'rinadigan matn */}
        <motion.p
          style={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Zamonaviy, tez va chiroyli veb-ilovalarni yarataman. Mening raqamli dunyomga xush kelibsiz!
        </motion.p>

        {/* 3D effektli tugma */}
        <motion.button
          style={styles.button}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          whileHover={{ scale: 1.1, boxShadow: "0px 10px 30px rgba(108, 99, 255, 0.5)" }}
          whileTap={{ scale: 0.95 }}
        >
          Loyihalarni ko'rish
        </motion.button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0b0f19",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  content: {
    textAlign: "center",
    zIndex: 2,
    maxWidth: "700px",
    padding: "0 20px",
  },
  title: {
    fontSize: "4rem",
    fontWeight: "800",
    marginBottom: "20px",
    letterSpacing: "-1px",
  },
  gradientText: {
    background: "linear-gradient(90deg, #6c63ff, #ff6584)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#a0aec0",
    lineHeight: "1.6",
    marginBottom: "40px",
  },
  button: {
    padding: "15px 40px",
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#fff",
    background: "linear-gradient(90deg, #6c63ff, #3f37c9)",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    outline: "none",
  },
  circle1: {
    position: "absolute",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "rgba(108, 99, 255, 0.2)",
    filter: "blur(80px)",
    top: "10%",
    left: "15%",
    zIndex: 1,
  },
  circle2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "rgba(255, 101, 132, 0.15)",
    filter: "blur(100px)",
    bottom: "10%",
    right: "15%",
    zIndex: 1,
  },
};

export default Home;