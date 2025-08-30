import React from 'react';

const TranslateIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C13.18 7.061 14.1 7.5 15 7.5h1.5m-3.375 3.375c.621 1.332 1.527 2.443 2.513 3.25M9 5.25c0 .621.504 1.125 1.125 1.125H12m0 0c1.004 0 1.945.31 2.75 1.125M12 12.75c-1.004 0-1.945-.31-2.75-1.125M12 12.75V21" />
  </svg>
);

export default TranslateIcon;