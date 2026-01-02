import { ContainerScroll, CardSticky } from '../../ui/cards-stack';
import './WhatWeServe.css';

const SERVICES = [
    {
        id: "service-1",
        title: "Discovery & Strategy",
        description:
            "We begin with understanding your vision, goals, and target audience. Through in-depth research and analysis, we craft a strategic roadmap that aligns with your business objectives and sets the foundation for success.",
        number: "01"
    },
    {
        id: "service-2",
        title: "Design & Prototyping",
        description:
            "Our creative team transforms ideas into stunning visual experiences. We create wireframes, prototypes, and high-fidelity designs that not only look beautiful but also provide intuitive user experiences.",
        number: "02"
    },
    {
        id: "service-3",
        title: "Development & Integration",
        description:
            "Using cutting-edge technologies, we build robust, scalable solutions. From front-end interfaces to back-end systems, we ensure seamless integration and optimal performance across all platforms.",
        number: "03"
    },
    {
        id: "service-4",
        title: "Testing & Quality Assurance",
        description:
            "Rigorous testing ensures your product works flawlessly. We conduct comprehensive QA processes, including functionality, performance, and security testing to deliver a polished final product.",
        number: "04"
    },
    {
        id: "service-5",
        title: "Launch & Ongoing Support",
        description:
            "Our partnership doesn't end at launch. We provide continuous support, monitoring, and optimization to ensure your digital presence remains cutting-edge and performs at its best.",
        number: "05"
    },
];

const WhatWeServe = () => {
    return (
        <section className="what-we-serve-section">
            <div className="what-we-serve-container">
                <div className="what-we-serve-grid">
                    {/* Left sticky content */}
                    <div className="what-we-serve-left">
                        <h5 className="what-we-serve-subtitle">What We Serve</h5>
                        <h2 className="what-we-serve-title">
                            Crafting Your{" "}
                            <span className="what-we-serve-highlight">Digital Journey</span>
                        </h2>
                        <p className="what-we-serve-description">
                            From concept to launch, we guide you through every step of the development process.
                            Our comprehensive approach ensures your project is built on a solid foundation of
                            strategy, creativity, and technical excellence.
                        </p>
                    </div>

                    {/* Right scrolling cards */}
                    <ContainerScroll className="what-we-serve-scroll">
                        {SERVICES.map((service, index) => (
                            <CardSticky
                                key={service.id}
                                index={index + 2}
                                className="service-card"
                            >
                                <div className="service-card-header">
                                    <h3 className="service-card-title">{service.title}</h3>
                                    <span className="service-card-number">{service.number}</span>
                                </div>
                                <p className="service-card-description">{service.description}</p>
                            </CardSticky>
                        ))}
                    </ContainerScroll>
                </div>
            </div>
        </section>
    );
};

export default WhatWeServe;
