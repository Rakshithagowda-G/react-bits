import { Zap, Palette, Search, Monitor, ShoppingCart, Server } from 'lucide-react';
import { motion } from 'motion/react';
import featureIcon from '../../../assets/feature.svg';
import './FeaturesSection.css';

const features = [
  {
    icon: Zap,
    title: "Fast Setup",
    info: "Get your website up and running in minutes with our intuitive AI-powered builder.",
  },
  {
    icon: Palette,
    title: "Customizable Templates",
    info: "Choose from a variety of stunning templates and customize them to suit your brand.",
  },
  {
    icon: Search,
    title: "SEO Optimized",
    info: "Built-in SEO features ensure your website ranks well on search engines.",
  },
  {
    icon: Monitor,
    title: "Responsive Design",
    info: "Your website will look great on any device, from desktops to mobile phones.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Ready",
    info: "Start selling online with our e-commerce features and integrations.",
  },
  {
    icon: Server,
    title: "Secure Hosting",
    info: "Enjoy peace of mind with secure and reliable hosting for your website.",
  },
];

// Container component with exact same animation as sky project
const Container = ({ children, className = '', delay = 0.2, reverse = false }) => {
  return (
    <motion.div
      className={`w-full h-full ${className}`}
      initial={{ opacity: 0, y: reverse ? -20 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ delay: delay, duration: 0.4, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
};

const FeaturesSection = () => {
  return (
    <section className="features-section">
      <div className="features-wrapper">
        <div className="hidden md:block features-bg-glow features-bg-glow-right"></div>
        <div className="hidden md:block features-bg-glow features-bg-glow-left"></div>
        
        <Container>
          <div className="features-header">
            <div className="section-badge">
              <span className="badge-spin"></span>
              <span className="badge-text">Features</span>
            </div>
            <h2 className="features-title">
              Discover our powerful features
            </h2>
            <p className="features-description">
              Skyneski offers a range of features to help you build a stunning website in no time
            </p>
          </div>
        </Container>

        <Container>
          <motion.div
            className="features-icon-display"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{
              duration: 0.8,
              ease: "easeOut"
            }}
          >
            <img src={featureIcon} alt="Features" className="features-icon-svg" />
          </motion.div>
        </Container>

        <Container>
          <div className="features-grid">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="feature-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                >
                  <motion.div
                    className="feature-icon"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1 + 0.2,
                      ease: "easeOut"
                    }}
                  >
                    <IconComponent className="icon" />
                  </motion.div>
                  <motion.h3
                    className="feature-title"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1 + 0.3,
                      ease: "easeOut"
                    }}
                  >
                    {feature.title}
                  </motion.h3>
                  <motion.p
                    className="feature-info"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1 + 0.4,
                      ease: "easeOut"
                    }}
                  >
                    {feature.info}
                  </motion.p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
};

export default FeaturesSection;

