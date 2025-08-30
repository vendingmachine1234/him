import React from 'react';

const PinaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 6.042L12 4.5l.75 1.542" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 7.5L12 9l2.25-1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.5L12 9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a7.5 7.5 0 007.5-7.5c0-4.142-3.358-7.5-7.5-7.5s-7.5 3.358-7.5 7.5A7.5 7.5 0 0012 21z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.03 17.03L6.97 6.97" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.03 6.97L6.97 17.03" />
  </svg>
);

export default PinaIcon;