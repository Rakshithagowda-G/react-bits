import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import './ArchSection.css';

gsap.registerPlugin(ScrollTrigger);

const ArchSection = () => {
    const containerRef = useRef(null);
    const archRef = useRef(null);
    const archRightRef = useRef(null);

    const data = [
        {
            id: 'green-arch',
            title: 'Green Cityscape',
            desc: 'Vibrant streets with vertical gardens and solar buildings. This oasis thrives on renewable energy, smart transport, and green spaces for biodiversity.',
            color: '#D5FF37',
            img: 'https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/cu8978xjlsjjpjk52ta0.webp'
        },
        {
            id: 'blue-arch',
            title: 'Blue Urban Oasis',
            desc: 'Avenues with azure facades and eco-structures. This hub uses clean energy, smart transit, and parks for urban wildlife.',
            color: '#7DD6FF',
            img: 'https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/trh7c8ufv1dqfrofdytd.webp'
        },
        {
            id: 'pink-arch',
            title: 'Fluid Architecture',
            desc: 'Desert refuge with fluid architecture and glowing interiors. This sanctuary harnesses solar power, sustainable design, and natural harmony for resilient living.',
            color: '#FFA0B0',
            img: 'https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/aw6qwur0pggp5r03whjq.webp'
        },
        {
            id: 'orange-arch',
            title: 'Martian Arches',
            desc: 'Ethereal structures arc over tranquil waters, bathed in the glow of a setting Martian sun. This desolate beauty showcases the stark, captivating landscape of the red planet.',
            color: '#FFA17B',
            img: 'https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/sqwn8u84zd1besgl0zpd.webp'
        }
    ];

    useEffect(() => {
        // Initialize Lenis
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        const ctx = gsap.context(() => {
            const imgs = gsap.utils.toArray(".arch-img-wrapper img");
            const wrappers = gsap.utils.toArray(".arch-img-wrapper");

            // Force initial dark background
            gsap.set(containerRef.current, { backgroundColor: "#060010" });

            // Set z-index for images
            wrappers.forEach((element, index) => {
                const zIndex = data.length - index;
                gsap.set(element, { zIndex: zIndex });
            });

            ScrollTrigger.matchMedia({
                "(min-width: 769px)": function () {
                    const mainTimeline = gsap.timeline({
                        scrollTrigger: {
                            trigger: archRef.current,
                            start: "top top",
                            end: "bottom bottom",
                            pin: archRightRef.current,
                            scrub: true,
                        }
                    });

                    gsap.set(imgs, {
                        clipPath: "inset(0)",
                        objectPosition: "0px 0%"
                    });

                    imgs.forEach((img, index) => {
                        const nextImage = imgs[index + 1] || null;
                        const sectionTimeline = gsap.timeline();

                        if (nextImage) {
                            sectionTimeline
                                .to(img, {
                                    clipPath: "inset(0px 0px 100%)",
                                    objectPosition: "0px 60%",
                                    duration: 1.5,
                                    ease: "none"
                                }, 0)
                                .to(nextImage, {
                                    objectPosition: "0px 40%",
                                    duration: 1.5,
                                    ease: "none"
                                }, 0);
                        }
                        mainTimeline.add(sectionTimeline);
                    });
                },
                "(max-width: 768px)": function () {
                    gsap.set(imgs, {
                        objectPosition: "0px 60%"
                    });

                    imgs.forEach((image) => {
                        gsap.timeline({
                            scrollTrigger: {
                                trigger: image,
                                start: "top-=70% top+=50%",
                                end: "bottom+=200% bottom",
                                scrub: true
                            }
                        })
                            .to(image, {
                                objectPosition: "0px 30%",
                                duration: 5,
                                ease: "none"
                            });
                    });
                }
            });
        }, containerRef);

        return () => {
            ctx.revert();
            lenis.destroy();
        };
    }, []);

    const LearnMoreIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" fill="none">
            <path fill="#121212" d="M5 2c0 1.105-1.895 2-3 2a2 2 0 1 1 0-4c1.105 0 3 .895 3 2ZM11 3.5c0 1.105-.895 3-2 3s-2-1.895-2-3a2 2 0 1 1 4 0ZM6 9a2 2 0 1 1-4 0c0-1.105.895-3 2-3s2 1.895 2 3Z" />
        </svg>
    );

    return (
        <div className="arch-section-wrapper" ref={containerRef} style={{ backgroundColor: '#060010' }}>
            <div className="arch-container">
                <div className="arch-spacer"></div>

                <div className="arch-layout" ref={archRef}>
                    <div className="arch-left">
                        {data.map((item, index) => (
                            <div className="arch-info" id={item.id} key={item.id} style={{ order: index * 2 }}>
                                <div className="content">
                                    <h2 className="header">{item.title}</h2>
                                    <p className="desc">{item.desc}</p>
                                    <a className="link" href="#" style={{ backgroundColor: item.color }}>
                                        <LearnMoreIcon /> <span>Learn More</span>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="arch-right" ref={archRightRef}>
                        {/* Reversed order for images to match original logic if needed, 
                            but original had data-index 4, 3, 2, 1 for Green, Blue, Pink, Orange.
                            Wait, indices:
                            4: Green
                            3: Blue
                            2: Pink
                            1: Orange
                            The code sets z-index based on data-index.
                        */}
                        {data.map((item, index) => (
                            <div
                                className="arch-img-wrapper"
                                key={`img-${item.id}`}
                                style={{ order: index * 2 + 1 }}
                            >
                                <img src={item.img} alt={item.title} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="arch-spacer"></div>
            </div>
        </div>
    );
};

export default ArchSection;
