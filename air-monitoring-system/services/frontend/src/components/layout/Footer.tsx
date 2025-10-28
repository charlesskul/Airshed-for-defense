import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center text-sm text-slate-600">
          <p className="font-semibold text-slate-800 mb-1">
            A.I.R. (An Intelligent Response)
          </p>
          <p>
            Smart Web Monitoring and Predictive Modeling System for Central Luzon's Airshed
          </p>
          <p className="mt-2 text-xs text-slate-500">
            © 2025 • Developed for Research and Educational Purposes
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
