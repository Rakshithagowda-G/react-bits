import { useState, useEffect } from 'react';
import SplitText from '../../../content/TextAnimations/SplitText/SplitText';
import landingBlur from '../../../assets/svg/landing-blur.svg';
import { GoArrowRight } from 'react-icons/go';
import FadeContent from '../../../content/Animations/FadeContent/FadeContent';

const ResponsiveSplitText = ({ isMobile, text, ...rest }) =>
  isMobile ? <span className={rest.className}>{text}</span> : <SplitText text={text} {...rest} />;

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth <= 768);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return (
    <div className="landing-content">
      <img
        src={landingBlur}
        alt=""
        aria-hidden="true"
        className="landing-gradient-blur"
        draggable="false"
        style={{ zIndex: 5 }}
      />

      <img
        src={landingBlur}
        alt=""
        aria-hidden="true"
        className="landing-gradient-blur"
        draggable="false"
        style={{ zIndex: 5 }}
      />

      <div className="hero-main-content">


        <h1 className="landing-title">
          <ResponsiveSplitText
            isMobile={isMobile}
            text="Building Digital Experiences"
            className="hero-split"
            splitType="chars"
            delay={30}
            duration={2}
            ease="elastic.out(0.5, 0.3)"
          />
          <br />
          <ResponsiveSplitText
            isMobile={isMobile}
            text="That Move Fast"
            className="hero-split"
            splitType="chars"
            delay={30}
            duration={2}
            ease="elastic.out(0.5, 0.3)"
          />
        </h1>

        <ResponsiveSplitText
          isMobile={isMobile}
          className="landing-subtitle"
          splitType="words"
          delay={25}
          duration={1}
          text="Where modern design meets powerful technology. Crafted for performance, clarity, and scale"
        />


      </div>
    </div>
  );
};

export default Hero;
