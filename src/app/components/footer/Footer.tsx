// src/components/footer/Footer.tsx - Using Logo component
import Link from 'next/link'
import { HiArrowRight } from 'react-icons/hi'
import Logo from '@/app/components/brand/Logo'

const footerLinks = {
  services: [
    { label: 'Business Automation', href: '/services' },
    { label: 'Custom SaaS Platforms', href: '/services' },
    { label: 'Internal Tools', href: '/services' },
    { label: 'AI-Powered Workflows', href: '/services' },
  ],
  company: [
    { label: 'Our Work', href: '/work' },
    { label: 'Process', href: '/process' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Case Studies', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'FAQ', href: '/about' },
  ]
}

const socialLinks = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'GitHub', href: '#' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#1A2850] border-t border-white/[0.04]">
      <div className="h-px bg-gradient-to-r from-transparent via-[#FF9800]/20 to-transparent" />
      
      <div className="container-wide py-16 md:py-20">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Logo size="md" />
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed mb-8 max-w-sm">
              We engineer software systems for businesses serious about 
              operational excellence. Not a dev shop — a technology partner 
              focused on measurable outcomes.
            </p>
            
            <div className="space-y-3 mb-8">
              <a 
                href="mailto:hello@buildora.studio" 
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#FF9800] transition-colors group"
              >
                <span className="text-[#FF9800] group-hover:translate-x-1 transition-transform">→</span>
                hello@buildora.studio
              </a>
            </div>
            
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] 
                             flex items-center justify-center text-slate-500 text-xs font-medium
                             hover:bg-[#FF9800]/10 hover:border-[#FF9800]/20 hover:text-[#FF9800]
                             transition-all duration-300"
                >
                  {social.label[0]}
                </a>
              ))}
            </div>
          </div>
          
          {/* Services links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-[#FF9800] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Company links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-[#FF9800] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Resources links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-6">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-[#FF9800] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium 
                           text-white bg-[#FF9800] rounded-lg hover:bg-[#FFB74D]
                           transition-all duration-300 group"
              >
                Start a Project
                <HiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Buildora Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span>Your Technology Partner</span>
            <div className="w-1 h-1 rounded-full bg-[#FF9800]/50" />
            <span>Engineering Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  )
}