import React, { useState } from 'react';
import { User } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const LEADERSHIP_ROLES = [
  {
    id: 'proprietor',
    name: 'Y SIDDAMMA',
    badge: 'PROPRIETOR',
    image: '/images/team/prop.png',
    imgClassName: 'object-cover object-top scale-[1.85] origin-top',
  },
  {
    id: 'managing-director',
    name: 'PUTHA CHINNA VENKATA SUBBA REDDY',
    badge: 'MANAGING DIRECTOR',
    image: '/images/team/md1.png',
    imgClassName: 'object-cover object-center',
  },
  {
    id: 'manager',
    name: 'V SARATHKUMAR',
    badge: 'MANAGER',
    image: '/images/team/man.png',
    imgClassName: 'object-cover object-[50%_15%] scale-[1.08]',
  },
];

const TECHNICAL_TEAM = [
  {
    id: 'technician',
    name: 'KUSULURU NARESH',
    role: 'TECHNICIAN',
    image: '/images/team/tech.png',
    imgClassName: 'object-cover object-[50%_18%]',
  },
  {
    id: 'technical-head',
    name: '',
    role: 'TECHNICAL HEAD',
    image: '/images/team/th.png',
    imgClassName: 'object-cover object-[50%_18%]',
  },
  {
    id: 'technical-assistant',
    name: 'DHARMAVARAM GANESH',
    role: 'TECHNICAL ASSISTANT',
    image: '/images/team/drive.png',
    imgClassName: 'object-cover object-[50%_15%] scale-[1.08]',
  },
];

function AvatarCircle({ src, alt, sizeClass, imgClassName = 'object-cover object-top' }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-subtle flex items-center justify-center shrink-0`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full ${imgClassName}`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <User className="w-1/2 h-1/2 text-slate-300" strokeWidth={1.5} />
      )}
    </div>
  );
}

/**
 * Meet the Team Section
 * Two-tier circular portrait layout (3 featured leadership circles + scrolling team strip)
 * positioned before the Learn more / FAQ section.
 */
export default function TeamSection() {
  return (
    <section id="team" className="py-10 sm:py-20 bg-white border-b border-slate-100 relative overflow-hidden">
      {/* Bright Sky & Clouds Background matching LoadingScreen */}
      <img
        src="/images/hero/hero-bright-clouds.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
        loading="lazy"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/50 to-white/75 backdrop-blur-[1px] z-0"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.2) 65%, rgba(255,255,255,0.45) 100%)',
        }}
      />

      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 items-center z-10">
        <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-medha-navy/35 whitespace-nowrap">
          Our • Team
        </span>
      </div>

      <div className="section-container max-w-5xl relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-7 sm:mb-12">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/90 border border-medha-orange/25 text-[10px] font-bold uppercase tracking-[0.18em] text-medha-orange mb-2.5 sm:mb-3 shadow-xs">
            Our Team
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-medha-navy tracking-tight">
            Meet the <span className="italic text-medha-orange">Team</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Dedicated solar specialists supporting residential, commercial, and outdoor installations across {COMPANY_INFO.location.city}.
          </p>
        </div>

        {/* Tier 1: Leadership Circles — Mobile: 2 (Proprietor + MD) on Row 1, Manager centered on Row 2; Desktop: 3-column Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6 sm:gap-8 max-w-3xl mx-auto mb-7 sm:mb-12">
          {LEADERSHIP_ROLES.map((leader) => (
            <div
              key={leader.id}
              className={`flex flex-col items-center text-center ${
                leader.id === 'manager' ? 'col-span-2 sm:col-span-1 max-w-[180px] sm:max-w-none mx-auto w-full' : ''
              }`}
            >
              <AvatarCircle
                src={leader.image}
                alt={leader.name}
                sizeClass="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 mb-2.5 sm:mb-4"
                imgClassName={leader.imgClassName}
              />
              <h3 className="text-xs sm:text-base font-bold text-medha-navy leading-snug">
                {leader.name}
              </h3>
              <span className="inline-block mt-1.5 sm:mt-2.5 px-3 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-medha-orange text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-xs">
                {leader.badge}
              </span>
            </div>
          ))}
        </div>

        {/* Tier 2: Small Technical Team Heading + Technician, Technical Head (center), Technical Assistant */}
        <div className="pt-6 sm:pt-8 border-t border-slate-200/70 max-w-2xl mx-auto text-center">
          <h3 className="text-xs sm:text-base font-bold uppercase tracking-[0.16em] text-medha-navy mb-4 sm:mb-6">
            Technical Team
          </h3>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-8 max-w-2xl mx-auto items-start">
            {TECHNICAL_TEAM.map((member) => (
              <div key={member.id} className="flex flex-col items-center text-center">
                <AvatarCircle
                  src={member.image}
                  alt={member.name || member.role}
                  sizeClass="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-2.5 sm:mb-3"
                  imgClassName={member.imgClassName}
                />
                {member.name && (
                  <h4 className="text-[11px] sm:text-sm font-bold text-medha-navy leading-snug">
                    {member.name}
                  </h4>
                )}
                <span className="inline-block mt-1.5 px-2 sm:px-3 py-0.5 rounded-full bg-white/90 border border-medha-orange/25 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-medha-orange shadow-xs leading-tight">
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
