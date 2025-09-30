import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-secondary mb-4 text-center">About SwiftCart Music</h1>
      <p className="text-gray-700 leading-relaxed text-lg mt-6">
        Welcome to SwiftCart Music, your premier destination for high-quality musical instruments. Founded in 2023, our mission is to provide musicians of all levels—from budding artists to seasoned professionals—with the tools they need to create, perform, and inspire.
      </p>
      <p className="text-gray-700 leading-relaxed text-lg mt-4">
        We believe that music has the power to connect people and transform lives. That's why we meticulously select every instrument in our collection, ensuring it meets our high standards of craftsmanship, tone, and playability. Whether you're looking for your first guitar or a professional-grade studio microphone, we've got you covered.
      </p>
       <p className="text-gray-700 leading-relaxed text-lg mt-4">
        Our team is composed of passionate musicians who understand the importance of finding the right instrument. We're here to offer expert advice and a seamless shopping experience, so you can focus on what truly matters: making music.
      </p>
    </div>
  );
};

export default AboutUs;
