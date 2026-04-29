import { motion } from "framer-motion";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Xabaringiz muvaffaqiyatli yuborildi!"); // Bu yerga keyinchalik EmailJS ulasangiz bo'ladi
  };

  return (
    <div style={styles.container}>
      {/* Orqa fon effektlari */}
      <motion.div
        style={styles.circleBg}
        animate={{ scale: [1, 1.1, 1], rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
      />

      <div style={styles.wrapper}>
        
        {/* Chap tomon: Aloqa ma'lumotlari */}
        <motion.div
          style={styles.infoSection}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={styles.title}>Men bilan bog'laning</h2>
          <p style={styles.subtitle}>
            Loyihangiz bormi yoki shunchaki fikr almashmoqchimisiz? Xabar qoldiring, men imkon qadar tezroq javob beraman!
          </p>

          <div style={styles.contactItems}>
            <div style={styles.contactItem}>
              <span style={styles.icon}>📍</span>
              <div>
                <h4 style={styles.itemTitle}>Manzil</h4>
                <p style={styles.itemText}>Toshkent, O'zbekiston</p>
              </div>
            </div>

            <div style={styles.contactItem}>
              <span style={styles.icon}>✉️</span>
              <div>
                <h4 style={styles.itemTitle}>Email</h4>
                <p style={styles.itemText}>example@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Ijtimoiy tarmoqlar tugmalari */}
          <div style={styles.socials}>
            {["Telegram", "GitHub", "LinkedIn"].map((social, index) => (
              <motion.a
                key={social}
                href="#"
                style={styles.socialLink}
                whileHover={{ y: -5, backgroundColor: "#6c63ff" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* O'ng tomon: Aloqa formasi */}
        <motion.div
          style={styles.formSection}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Ismingiz</label>
              <input type="text" placeholder="Ismingizni kiriting" style={styles.input} required />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Emailingiz</label>
              <input type="email" placeholder="example@gmail.com" style={styles.input} required />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Xabaringiz</label>
              <textarea rows="5" placeholder="Xabaringizni bu yerga yozing..." style={styles.textarea} required></textarea>
            </div>

            <motion.button
              type="submit"
              style={styles.submitBtn}
              whileHover={{ scale: 1.02, boxShadow: "0px 10px 20px rgba(108, 99, 255, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Yuborish 🚀
            </motion.button>
          </form>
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
    padding: "60px 20px",
    position: "relative",
    overflow: "hidden",
  },
  circleBg: {
    position: "absolute",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, rgba(108, 99, 255, 0.15), rgba(255, 101, 132, 0.15))",
    filter: "blur(120px)",
    top: "-10%",
    right: "-10%",
    zIndex: 1,
  },
  wrapper: {
    display: "grid",
    gridTemplateColumns: "1fr 1.2fr",
    gap: "50px",
    maxWidth: "1100px",
    width: "100%",
    zIndex: 2,
    alignItems: "center",
  },
  infoSection: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  title: {
    fontSize: "3rem",
    fontWeight: "800",
    marginBottom: "20px",
    background: "linear-gradient(90deg, #6c63ff, #ff6584)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: "1.1rem",
    color: "#a0aec0",
    lineHeight: "1.8",
    marginBottom: "40px",
  },
  contactItems: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
    marginBottom: "40px",
  },
  contactItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  icon: {
    fontSize: "2rem",
    background: "#1a1f33",
    padding: "15px",
    borderRadius: "15px",
    border: "1px solid #2d3748",
  },
  itemTitle: {
    fontSize: "1.1rem",
    fontWeight: "600",
    marginBottom: "5px",
  },
  itemText: {
    color: "#a0aec0",
  },
  socials: {
    display: "flex",
    gap: "15px",
  },
  socialLink: {
    textDecoration: "none",
    color: "#fff",
    padding: "10px 20px",
    backgroundColor: "#1a1f33",
    borderRadius: "10px",
    border: "1px solid #2d3748",
    fontWeight: "500",
    fontSize: "0.9rem",
    transition: "background-color 0.3s",
  },
  formSection: {
    backgroundColor: "#141b2d",
    padding: "40px",
    borderRadius: "24px",
    border: "1px solid #2d3748",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "0.9rem",
    fontWeight: "500",
    color: "#a0aec0",
  },
  input: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #2d3748",
    backgroundColor: "#0b0f19",
    color: "#fff",
    outline: "none",
    fontSize: "1rem",
    transition: "border-color 0.3s",
  },
  textarea: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #2d3748",
    backgroundColor: "#0b0f19",
    color: "#fff",
    outline: "none",
    fontSize: "1rem",
    fontFamily: "inherit",
    resize: "none",
    transition: "border-color 0.3s",
  },
  submitBtn: {
    padding: "16px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(90deg, #6c63ff, #ff6584)",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default Contact;