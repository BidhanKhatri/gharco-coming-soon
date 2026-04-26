"use client";
import React from "react";

export default function ContactBar() {
  const socialLinks = [
    {
      id: "enquiry",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <line x1="9" y1="9" x2="15" y2="9" />
          <line x1="9" y1="13" x2="11" y2="13" />
        </svg>
      ),
      label: "Enquiry",
      href: "#",
    },
    {
      id: "mail",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      label: "Email",
      href: "mailto:hello@gharco.com",
    },
    {
      id: "facebook",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
      label: "Facebook",
      href: "#",
    },
    {
      id: "instagram",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      label: "Instagram",
      href: "#",
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl pointer-events-auto group">
      {socialLinks.map((link) => (
        <a
          key={link.id}
          href={link.href}
          className="relative flex items-center justify-center w-10 h-10 text-white/50 hover:text-gharco-accent hover:bg-white/5 rounded-xl transition-all duration-300 group/link"
          aria-label={link.label}
        >
          {link.icon}
          
          {/* Tooltip */}
          <span className="absolute right-14 px-3 py-1 bg-black/80 backdrop-blur-md text-[10px] tracking-widest uppercase text-white rounded-md opacity-0 group-hover/link:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none shadow-xl">
            {link.label}
          </span>
          
          {/* Active indicator (subtle) */}
          <div className="absolute inset-0 bg-gharco-accent/20 blur-md rounded-full opacity-0 group-hover/link:opacity-100 transition-opacity" />
        </a>
      ))}
    </div>
  );
}
