import React from 'react';
import { Page } from '../types';

interface PageViewProps {
  page: Page;
}

const PageView: React.FC<PageViewProps> = ({ page }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-secondary mb-4 text-center">{page.title}</h1>
      <div 
        className="prose lg:prose-xl max-w-none" 
        dangerouslySetInnerHTML={{ __html: page.content }} 
      />
    </div>
  );
};

export default PageView;
