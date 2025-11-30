import React from 'react';

interface CTAProps {
  onGetStartedClick: () => void;
}

const CTA: React.FC<CTAProps> = ({ onGetStartedClick }) => {
  return (
    <section id="contact" className="py-20 bg-background dark:bg-k-primary">
      <div className="container mx-auto px-6 text-center">
        <div className="bg-card dark:bg-k-secondary p-10 rounded-lg max-w-3xl mx-auto shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-k-foreground mb-4">Ready to Build Your Future?</h2>
          <p className="text-muted-foreground dark:text-k-muted max-w-2xl mx-auto mb-8">
            Let's create something amazing together. Get started with KielTech today and turn your vision into reality.
          </p>
          <button
            onClick={onGetStartedClick}
            className="bg-primary dark:bg-k-accent text-primary-foreground dark:text-k-primary font-bold py-4 px-10 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl inline-block"
          >
            Get Started for Free
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;