import React from 'react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      number: 1,
      title: 'Nominate',
      description: 'Share your favorite cafés with the community. You can nominate up to 20 cafés.'
    },
    {
      number: 2,
      title: 'Explore',
      description: 'Browse our interactive map to discover new cafés and see what others recommend.'
    },
    {
      number: 3,
      title: 'Connect',
      description: 'Follow cafés on Facebook and connect with the local coffee community.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-cafe-dark mb-4">How It Works</h2>
          <p className="text-lg text-cafe-brown max-w-2xl mx-auto">
            Join our community in discovering and celebrating the best cafés in Cagayan de Oro
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.number} className="text-center">
              <div className="bg-cafe-gold text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                {feature.number}
              </div>
              <h3 className="text-xl font-semibold text-cafe-dark mb-2">{feature.title}</h3>
              <p className="text-cafe-brown">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
