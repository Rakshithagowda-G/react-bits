import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { LampContainer } from '../../ui/lamp.jsx';
import './CTASection.css';

const CTASection = () => {
  return (
    <LampContainer className="cta-lamp-wrapper">
      <div className="cta-content-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.2,
            duration: 0.6,
            ease: "easeOut",
          }}
          className="section-badge"
        >
          <span className="badge-spin"></span>
          <span className="badge-text">Get Started</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.6,
            ease: "easeOut",
          }}
          className="cta-title"
        >
          Let's Build the Future Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.6,
            ease: "easeOut",
          }}
          className="cta-description"
        >
          Have a project in mind or a problem to solve? Talk to our experts today and discover how SKYNESKI can help you innovate smarter.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.6,
            ease: "easeOut",
          }}
          className="cta-buttons"
        >
          <a href="#" className="cta-button-primary">
            Contact Us <ArrowRight className="button-icon" />
          </a>

        </motion.div>
      </div>
    </LampContainer>
  );
};

export default CTASection;
