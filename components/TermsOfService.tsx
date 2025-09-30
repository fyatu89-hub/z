import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-secondary mb-4 text-center">Terms of Service</h1>
      <p className="text-gray-700 leading-relaxed text-lg mt-6">
        This is a placeholder for the Terms of Service. In a real application, this page would contain the rules and regulations for using the website and its services.
      </p>
      <p className="text-gray-700 leading-relaxed text-lg mt-4">
        By accessing or using our website, you agree to be bound by these terms. If you disagree with any part of the terms, then you may not access the service.
      </p>
    </div>
  );
};

export default TermsOfService;