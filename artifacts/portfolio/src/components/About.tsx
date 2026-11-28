import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-bold uppercase tracking-widest text-[var(--accent-yellow)] mb-3"
        >
          About Me
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold tracking-tight mb-8"
        >
          Technical foundations. Enterprise perspective.
        </motion.h2>

        <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            My career has grown from hands-on engineering and consulting into architectural leadership, with an increasing focus on enterprise cybersecurity, governance and organisational resilience.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            I bring that technical grounding to conversations about strategy, risk and transformation. I care about making sound decisions, explaining the trade-offs and ensuring the direction we set can work in practice.
          </motion.p>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-foreground font-medium"
          >
            Alongside my professional work, I’m developing Singulr and exploring how AI-supported platforms can make cybersecurity knowledge and governance easier to navigate.
          </motion.p>
        </div>

      </div>
    </section>
  );
}
