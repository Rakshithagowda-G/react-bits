import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CardSlider.css';

gsap.registerPlugin(ScrollTrigger);

const math = {
  lerp: (a, b, n) => {
    return (1 - n) * a + n * b;
  },
  norm: (value, min, max) => {
    return (value - min) / (max - min);
  }
};

const CardSlider = ({ cards = [] }) => {
  const sectionRef = useRef(null);
  const contentRef1 = useRef(null);
  const contentRef2 = useRef(null);
  const handleRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const smoothScrollRef = useRef(null);

  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth <= 768);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  useEffect(() => {
    if (isMobile || !sectionRef.current || !contentRef1.current || !contentRef2.current) return;

    const config = {
      height: window.innerHeight,
      width: window.innerWidth
    };

    class Smooth {
      constructor() {
        this.section = sectionRef.current;
        this.content = [contentRef1.current, contentRef2.current];
        
        this.dom = {
          section: this.section,
          content: this.content,
          elems: [
            [...this.content[0].querySelectorAll('.js-slide')],
            [...this.content[1].querySelectorAll('.js-slide')]
          ],
          handle: handleRef.current
        };
        
        this.data = {
          total: this.dom.elems[0].length - 1,
          current: 0,
          last: {
            one: 0,
            two: 0
          }
        };

        this.bounds = {
          width: 0,
          max: 0
        };
        
        this.rAF = null;
        this.scrollTrigger = null;
      }

      setBounds(elems) {
        let w = 0;
        
        elems.forEach((el) => {
          const bounds = el.getBoundingClientRect();
          el.style.position = 'absolute';
          el.style.top = '0';
          el.style.left = `${w}px`;
          w = w + bounds.width;
        });
        
        this.bounds.width = w;
        this.bounds.max = Math.max(0, this.bounds.width - config.width);
        
        if (elems === this.dom.elems[0]) {
          this.dom.content[0].style.width = `${w}px`;
          this.dom.content[1].style.width = `${w}px`;
        }
      }

      scroll() {
        // Get scroll progress from ScrollTrigger
        if (this.scrollTrigger) {
          const progress = this.scrollTrigger.progress;
          this.data.current = progress * this.bounds.max;
        }
      }

      run() {
        this.data.last.one = math.lerp(this.data.last.one, this.data.current, 0.085);
        this.data.last.one = Math.floor(this.data.last.one * 100) / 100;
        
        this.data.last.two = math.lerp(this.data.last.two, this.data.current, 0.08);
        this.data.last.two = Math.floor(this.data.last.two * 100) / 100;
        
        const diff = this.data.current - this.data.last.one;
        const acc = diff / config.width;
        const velo = +acc;
        const bounce = 1 - Math.abs(velo * 0.25);
        const skew = velo * 7.5;
        
        this.dom.content[0].style.transform = `translate3d(-${this.data.last.one.toFixed(2)}px, 0, 0) scaleY(${bounce}) skewX(${skew}deg)`;
        this.dom.content[1].style.transform = `translate3d(-${this.data.last.two.toFixed(2)}px, 0, 0) scaleY(${bounce})`;
        
        if (this.dom.handle) {
          const scale = this.bounds.max > 0 ? math.norm(this.data.last.two, 0, this.bounds.max) : 0;
          this.dom.handle.style.transform = `scaleX(${scale})`;
        }

        this.requestAnimationFrame();
      }

      requestAnimationFrame() {
        this.rAF = requestAnimationFrame(() => this.run());
      }

      init() {
        // Wait for layout
        setTimeout(() => {
          this.setBounds(this.dom.elems[0]);
          this.setBounds(this.dom.elems[1]);
          
          const scrollDistance = this.bounds.max + config.height;
          
          // Create ScrollTrigger to pin section and track scroll
          this.scrollTrigger = ScrollTrigger.create({
            trigger: this.section,
            start: 'top top',
            end: `+=${scrollDistance}`,
            pin: true,
            scrub: 0,
            anticipatePin: 1,
            onUpdate: (self) => {
              // Clamp progress to 1 to ensure we don't overscroll
              const progress = Math.min(Math.max(self.progress, 0), 1);
              this.data.current = progress * this.bounds.max;
            },
            onLeave: () => {
              // When leaving, ensure we're at max and stop horizontal scroll
              this.data.current = this.bounds.max;
            },
            onLeaveBack: () => {
              // When scrolling back up, reset
              this.data.current = 0;
            }
          });
          
          this.requestAnimationFrame();
        }, 100);
      }

      resize() {
        config.height = window.innerHeight;
        config.width = window.innerWidth;
        this.setBounds(this.dom.elems[0]);
        this.setBounds(this.dom.elems[1]);
        if (this.scrollTrigger) {
          this.scrollTrigger.refresh();
        }
      }

      destroy() {
        if (this.scrollTrigger) {
          this.scrollTrigger.kill();
        }
        if (this.rAF) {
          cancelAnimationFrame(this.rAF);
        }
        window.removeEventListener('resize', this.resize);
      }
    }

    // Wait for images to load
    const images = contentRef1.current.querySelectorAll('img');
    let loadedCount = 0;
    const totalImages = images.length;

    const checkImagesLoaded = () => {
      if (loadedCount === totalImages || totalImages === 0) {
        const smooth = new Smooth();
        smooth.init();
        smoothScrollRef.current = smooth;
        
        // Add resize handler
        const handleResize = () => smooth.resize();
        window.addEventListener('resize', handleResize);
      }
    };

    if (totalImages === 0) {
      checkImagesLoaded();
    } else {
      images.forEach((img) => {
        if (img.complete) {
          loadedCount++;
          checkImagesLoaded();
        } else {
          img.addEventListener('load', () => {
            loadedCount++;
            checkImagesLoaded();
          });
          img.addEventListener('error', () => {
            loadedCount++;
            checkImagesLoaded();
          });
        }
      });
    }

    return () => {
      if (smoothScrollRef.current) {
        smoothScrollRef.current.destroy();
      }
    };
  }, [isMobile, cards]);

  const defaultCards = [
    {
      id: 1,
      image: '/assets/gif/messages.gif',
      title: 'Free & Open Source',
      number: '100',
      subtitle: '%',
      description: 'Loved by devs around the world'
    },
    {
      id: 2,
      image: '/assets/gif/components.gif',
      title: 'Creative Components',
      number: '110',
      subtitle: '+',
      description: 'Growing weekly & only getting better'
    },
    {
      id: 3,
      image: '/assets/gif/switch.gif',
      title: 'Component Variants',
      number: '4',
      subtitle: '',
      description: 'Pick your favourite technologies'
    },
    {
      id: 4,
      image: '/assets/gif/messages.gif',
      title: 'Free & Open Source',
      number: '100',
      subtitle: '%',
      description: 'Loved by devs around the world'
    }
  ];

  const displayCards = cards.length > 0 ? cards.slice(0, 4) : defaultCards;

  if (isMobile) {
    return (
      <section className="card-slider-section-mobile">
        <div className="card-slider-mobile">
          {displayCards.map((card, index) => (
            <div key={card.id || index} className="card-slider__item-mobile">
              <div className="card-slider__img-wrapper-mobile">
                <div
                  className="card-slider__img-mobile"
                  style={{ backgroundImage: `url(${card.image})` }}
                />
              </div>
              <div className="card-slider__caption-mobile">
                <span className="card-slider__number-mobile">
                  {card.number || String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="card-slider__title-mobile">{card.title}</h2>
                <div className="card-slider__tags-mobile">
                  {card.tags?.map((tag, tagIndex) => (
                    <span key={tagIndex} className="card-slider__tag-mobile">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="card-slider__link-mobile">explore</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="card-slider-wrapper" ref={sectionRef}>
      <div className="scroll" data-scroll>
        <div className="scroll-content" data-scroll-content ref={contentRef1}>
          {displayCards.map((card, index) => {
            const slideClass = `slide slide--${(index % 3) + 1} js-slide`;
            return (
              <article key={card.id || index} className={slideClass}>
                <div className="slide__inner">
                  <div className="slide__img js-transition-img">
                    <figure className="js-transition-img__inner">
                      <div className="slide__card-content">
                        <div className="slide__card-number">
                          <span className="slide__card-number-main">{card.number}</span>
                          {card.subtitle && <span className="slide__card-number-sub">{card.subtitle}</span>}
                        </div>
                        <h3 className="slide__card-title">{card.title}</h3>
                        <p className="slide__card-description">{card.description}</p>
                      </div>
                    </figure>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="scroll-content scroll-content--last" data-scroll-content ref={contentRef2}>
          {displayCards.map((card, index) => {
            const slideClass = `slide slide--${(index % 3) + 1} js-slide`;
            return (
              <article key={`overlay-${card.id || index}`} className={slideClass}>
                <div className="slide__inner">
                  <div className="slide__sub-title"><span>Feature</span></div>
                  <h1 className="slide__title">
                    <div className="js-transition-title">{card.title}</div>
                  </h1>
                  <div className="slide__img slide__img--proxy"></div>
                  <div className="slide__project">{card.description}</div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="scrollbar" data-scrollbar>
          <div className="scrollbar__handle js-scrollbar__handle" ref={handleRef}></div>
        </div>
      </div>
    </section>
  );
};

export default CardSlider;
