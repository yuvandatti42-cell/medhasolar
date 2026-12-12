import React, { useState } from 'react';

/**
 * BrandLogo component for MEDHA ENTERPRISES
 * 1. Checks for user-provided /images/branding/medha-logo.png
 * 2. Falls back to vector /images/branding/medha-logo.svg
 * 3. Gracefully defaults to an inline responsive SVG mark
 */
export default function BrandLogo({ className = 'h-11', textClassName = '', onClick }) {
  const [logoSrc, setLogoSrc] = useState('/images/branding/logo.jpeg');
  const [imgFailed, setImgFailed] = useState(false);

  const handleError = () => {
    if (logoSrc === '/images/branding/logo.jpeg') {
      setLogoSrc('/images/branding/medha-logo.svg');
    } else {
      setImgFailed(true);
    }
  };

  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="Medha Enterprises Home"
      className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-medha-orange rounded-lg p-0.5 transition-transform duration-200 active:scale-95"
    >
      {!imgFailed ? (
        <img
          src={logoSrc}
          alt="Medha Enterprises - Sunny Roofs, Happy Proofs"
          className={`${className} w-auto object-contain transition-transform duration-200 group-hover:scale-105`}
          onError={handleError}
        />
      ) : (
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medha-orange to-amber-500 flex items-center justify-center text-white shadow-md font-extrabold text-lg tracking-wider">
            M
          </div>
          <div className="flex flex-col text-left">
            <span className={`font-extrabold text-lg tracking-tight leading-tight text-medha-navy uppercase ${textClassName}`}>
              MEDHA <span className="text-medha-orange">ENTERPRISES</span>
            </span>
            <span className="text-[11px] text-medha-blue font-semibold tracking-wider uppercase">
              Sunny Roofs, Happy Proofs
            </span>
          </div>
        </div>
      )}
    </a>
  );
}
