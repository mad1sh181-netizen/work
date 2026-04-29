import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Lugat() {
  // 1. Brauzer xotirasidan so'zlarni yuklash yoki boshlang'ich so'zlar
  const [words, setWords] = useState(() => {
    const savedWords = localStorage.getItem("vocab_words");
    return savedWords ? JSON.parse(savedWords) : [
      { id: 1, english: "Breathtaking", uzbek: "Hayratlanarli / Juda go'zal", example: "The view from the top was breathtaking." },
      { id: 2, english: "Consistency", uzbek: "Doimiylik / Izchillik", example: "Consistency is key to learning a language." },
      { id: 3, english: "Empower", uzbek: "Kuch bermoq / Vakolat bermoq", example: "Education empowers people." }
    ];
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Yangi so'z qo'shish uchun form holatlari
  const [newEng, setNewEng] = useState("");
  const [newUz, setNewUz] = useState("");
  const [newEx, setNewEx] = useState("");

  // 2. Har safar so'zlar o'zgarganda xotiraga yozish
  useEffect(() => {
    localStorage.setItem("vocab_words", JSON.stringify(words));
  }, [words]);

  // Keyingi/Oldingi so'z boshqaruvi
  const handleNext = () => {
    setIsFlipped(false);
    if (words.length > 0) {
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
      }, 200);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (words.length > 0) {
      setTimeout(() => {
        setCurrentIndex((prev) => (prev - 1 + words.length) % words.length);
      }, 200);
    }
  };

  // Yangi so'z qo'shish funksiyasi
  const handleAddWord = (e) => {
    e.preventDefault();
    if (!newEng || !newUz) return;

    const newWord = {
      id: Date.now(),
      english: newEng,
      uzbek: newUz,
      example: newEx || "Misol yozilmagan",
    };

    setWords([...words, newWord]);
    setNewEng("");
    setNewUz("");
    setNewEx("");
  };

  // So'zni ro'yxatdan o'chirish
  const handleDelete = (id) => {
    const updatedWords = words.filter(word => word.id !== id);
    setWords(updatedWords);
    if (currentIndex >= updatedWords.length && updatedWords.length > 0) {
      setCurrentIndex(0);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.dashboardGrid}>
        
        {/* 🎴 CHAP QISM: 3D KARTALAR VA NAVIGATION */}
        <div style={styles.leftSection}>
          <motion.h2 style={styles.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            So'z Yodlash 🧠
          </motion.h2>

          {words.length > 0 ? (
            <>
              <div style={styles.cardWrapper}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex + (isFlipped ? "-back" : "-front")}
                    style={styles.card}
                    onClick={() => setIsFlipped(!isFlipped)}
                    initial={{ rotateY: isFlipped ? -180 : 180, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: isFlipped ? 180 : -180, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    {!isFlipped ? (
                      <div style={styles.cardFront}>
                        <span style={styles.badgeEng}>English</span>
                        <h3 style={styles.wordMain}>{words[currentIndex]?.english}</h3>
                        <p style={styles.tip}>Ko'rish uchun bosing</p>
                      </div>
                    ) : (
                      <div style={styles.cardBack}>
                        <span style={styles.badgeUz}>O'zbekcha</span>
                        <h3 style={styles.wordMain}>{words[currentIndex]?.uzbek}</h3>
                        <p style={styles.exampleText}>"{words[currentIndex]?.example}"</p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div style={styles.controls}>
                <motion.button style={styles.navBtn} onClick={handlePrev} whileTap={{ scale: 0.9 }}>⬅️ Oldingi</motion.button>
                <span style={styles.counter}>{currentIndex + 1} / {words.length}</span>
                <motion.button style={styles.navBtn} onClick={handleNext} whileTap={{ scale: 0.9 }}>Keyingi ➡️</motion.button>
              </div>
            </>
          ) : (
            <p style={{ color: "#a0aec0" }}>Hozircha so'zlar yo'q. O'ng tomondan qo'shing!</p>
          )}
        </div>

        {/* ➕ O'NG QISM: SO'Z QO'SHISH FORMASI */}
        <motion.div style={styles.rightSection} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <h3 style={styles.sectionTitle}>Yangi So'z Qo'shish ✨</h3>
          <form onSubmit={handleAddWord} style={styles.form}>
            <input style={styles.input} type="text" placeholder="Inglizcha so'z" value={newEng} onChange={(e) => setNewEng(e.target.value)} required />
            <input style={styles.input} type="text" placeholder="O'zbekcha tarjimasi" value={newUz} onChange={(e) => setNewUz(e.target.value)} required />
            <textarea style={styles.textarea} placeholder="Misol jumlasi (ixtiyoriy)" rows="3" value={newEx} onChange={(e) => setNewEx(e.target.value)} />
            <motion.button type="submit" style={styles.addBtn} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              Ro'yxatga Qo'shish 🚀
            </motion.button>
          </form>
        </motion.div>

      </div>

      <hr style={styles.divider} />

      {/* 📜 PASTI: BARCHA SO'ZLAR JADVALI */}
      <motion.div style={styles.tableSection} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <h3 style={styles.sectionTitle}>Mening Lug'atim ({words.length})</h3>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Inglizcha</th>
                <th style={styles.th}>O'zbekcha</th>
                <th style={styles.th}>Misol</th>
                <th style={styles.th}>Harakat</th>
              </tr>
            </thead>
            <tbody>
              {words.map((word) => (
                <tr key={word.id} style={styles.tr}>
                  <td style={styles.tdEng}>{word.english}</td>
                  <td style={styles.tdUz}>{word.uzbek}</td>
                  <td style={styles.tdEx}>{word.example}</td>
                  <td style={styles.td}>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(word.id)}>O'chirish</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#0b0f19",
    color: "#fff",
    fontFamily: "system-ui, sans-serif",
    padding: "40px 50px",
  },
  dashboardGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "50px",
    alignItems: "center",
    marginTop: "40px",
  },
  leftSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "30px",
    background: "linear-gradient(90deg, #6c63ff, #ff6584)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  cardWrapper: {
    width: "400px",
    height: "260px",
    perspective: "1000px",
    cursor: "pointer",
  },
  card: {
    width: "100%",
    height: "100%",
    backgroundColor: "#141b2d",
    borderRadius: "24px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
    transformStyle: "preserve-3d",
    position: "relative",
  },
  cardFront: { display: "flex", flexDirection: "column", alignItems: "center" },
  cardBack: { display: "flex", flexDirection: "column", alignItems: "center" },
  wordMain: { fontSize: "2.2rem", fontWeight: "700", textAlign: "center", marginBottom: "15px" },
  tip: { fontSize: "0.85rem", color: "#718096" },
  exampleText: { fontSize: "0.95rem", color: "#a0aec0", fontStyle: "italic", textAlign: "center" },
  badgeEng: { position: "absolute", top: "20px", padding: "4px 12px", background: "rgba(108, 99, 255, 0.2)", color: "#6c63ff", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600" },
  badgeUz: { position: "absolute", top: "20px", padding: "4px 12px", background: "rgba(255, 101, 132, 0.2)", color: "#ff6584", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600" },
  controls: { display: "flex", alignItems: "center", gap: "25px", marginTop: "30px" },
  navBtn: { padding: "12px 20px", background: "#1a1f33", color: "#fff", border: "1px solid #2d3748", borderRadius: "12px", cursor: "pointer" },
  counter: { fontSize: "1.1rem", color: "#a0aec0", fontWeight: "bold" },
  rightSection: {
    background: "#141b2d",
    padding: "35px",
    borderRadius: "24px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  },
  sectionTitle: { fontSize: "1.5rem", fontWeight: "600", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "14px", borderRadius: "12px", background: "#0b0f19", border: "1px solid #2d3748", color: "#fff", outline: "none" },
  textarea: { padding: "14px", borderRadius: "12px", background: "#0b0f19", border: "1px solid #2d3748", color: "#fff", outline: "none", resize: "none" },
  addBtn: { padding: "16px", borderRadius: "12px", background: "linear-gradient(90deg, #6c63ff, #ff6584)", color: "#fff", border: "none", fontWeight: "600", cursor: "pointer" },
  divider: { margin: "50px 0", border: "none", borderBottom: "1px solid rgba(255, 255, 255, 0.05)" },
  tableSection: { width: "100%" },
  tableContainer: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", background: "#141b2d", borderRadius: "16px", overflow: "hidden" },
  th: { textAlign: "left", padding: "15px", background: "#1a1f33", color: "#a0aec0" },
  tr: { borderBottom: "1px solid rgba(255, 255, 255, 0.03)" },
  tdEng: { padding: "15px", color: "#fff", fontWeight: "600" },
  tdUz: { padding: "15px", color: "#a0aec0" },
  tdEx: { padding: "15px", color: "#718096", fontStyle: "italic" },
  td: { padding: "15px" },
  deleteBtn: { padding: "8px 12px", background: "rgba(255, 101, 132, 0.15)", color: "#ff6584", border: "none", borderRadius: "8px", cursor: "pointer" },
};

export default Lugat;