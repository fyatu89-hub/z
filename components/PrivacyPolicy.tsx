import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-secondary mb-4 text-center">Privacy Policy</h1>
      <p className="text-gray-700 leading-relaxed text-lg mt-6">
        This is a placeholder for the Privacy Policy. In a real application, this page would detail how user data is collected, used, and protected.
      </p>
      <p className="text-gray-700 leading-relaxed text-lg mt-4">
        We are committed to protecting your privacy. This policy outlines our practices concerning the information we collect from you or that you may provide when you visit our website.
      </p>
    </div>
  );
};

export default PrivacyPolicy;