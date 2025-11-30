import React from 'react';
import CodeIcon from './icons/CodeIcon';
import BrainCircuitIcon from './icons/BrainCircuitIcon';
import CloudIcon from './icons/CloudIcon';
import AnimatedItem from './AnimatedItem';

const featuresData = [
  {
    icon: <CodeIcon />,
    title: 'Web Development',
    description: 'Crafting responsive, high-performance web applications with modern frameworks and pixel-perfect design.',
  },
  {
    icon: <BrainCircuitIcon />,
    title: 'AI Solutions',
    description: 'Leveraging machine learning and large language models to build intelligent systems that automate and innovate.',
  },
  {
    icon: <CloudIcon />,
    title: 'Cloud Infrastructure',
    description: 'Designing and managing robust, scalable, and secure cloud architectures for optimal performance.',
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-card dark:bg-k-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-k-foreground">Our Expertise</h2>
          <p className="text-muted-foreground dark:text-k-muted mt-4 max-w-2xl mx-auto">
            We specialize in a range of technologies to bring your vision to life.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <AnimatedItem key={index} delay={index * 150}>
              <div
                className="bg-background dark:bg-k-primary p-8 rounded-lg shadow-xl hover:shadow-primary/20 dark:hover:shadow-k-accent/20 transform hover:-translate-y-2 transition-all duration-300 h-full"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-card dark:bg-k-secondary mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground dark:text-k-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground dark:text-k-muted">{feature.description}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
