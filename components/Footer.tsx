import React from 'react';
import { Link } from 'react-router-dom';
import XIcon from './icons/XIcon';
import GithubIcon from './icons/GithubIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import FacebookIcon from './icons/FacebookIcon';
import InstagramIcon from './icons/InstagramIcon';


const SocialIcon: React.FC<{ href: string; children: React.ReactNode, name: string }> = ({ href, children, name }) => (
    <a href={href} className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110">
      <span className="sr-only">{name}</span>
      {children}
    </a>
  );

const Footer: React.FC = () => {
  const sections = [
    {
      title: 'Solutions',
      links: [
        { name: 'Marketing', href: '/solutions/marketing' }, 
        { name: 'Analytics', href: '/solutions/analytics' }, 
        { name: 'Commerce', href: '/solutions/commerce' }, 
        { name: 'Insights', href: '/solutions/insights' }
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'Pricing', href: '/support/pricing' }, 
        { name: 'Documentation', href: '/support/documentation' }, 
        { name: 'Guides', href: '/support/guides' }, 
        { name: 'API Status', href: '/support/api-status' }
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', href: '/company/about' }, 
        { name: 'Blog', href: '/company/blog' }, 
        { name: 'Jobs', href: '/company/jobs' }, 
        { name: 'Press', href: '/company/press' }
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Claim', href: '/legal/claim' }, 
        { name: 'Privacy', href: '/legal/privacy' }, 
        { name: 'Terms', href: '/legal/terms' }
      ],
    },
  ];

  const socialLinks = [
    { name: 'X', icon: <XIcon />, href: '#' },
    { name: 'GitHub', icon: <GithubIcon />, href: '#' },
    { name: 'LinkedIn', icon: <LinkedInIcon />, href: '#' },
    { name: 'Facebook', icon: <FacebookIcon />, href: '#' },
    { name: 'Instagram', icon: <InstagramIcon />, href: '#' },
  ]

  return (
    <footer className="bg-gray-800 text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="container mx-auto px-6 py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
                <svg className="h-8 w-auto text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z" />
                </svg>
              <span className="text-xl font-bold">SynthWave</span>
            </Link>
            <p className="text-gray-400 text-base">
              Supercharging workflows for teams worldwide.
            </p>
            <div className="flex space-x-6">
                {socialLinks.map(link => (
                    <SocialIcon key={link.name} href={link.href} name={link.name}>{link.icon}</SocialIcon>
                ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
                <div>
                    <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{sections[0].title}</h3>
                    <ul className="mt-4 space-y-4">
                        {sections[0].links.map(link => <li key={link.name}><Link to={link.href} className="text-base text-gray-400 hover:text-white">{link.name}</Link></li>)}
                    </ul>
                </div>
                <div className="mt-12 md:mt-0">
                    <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{sections[1].title}</h3>
                    <ul className="mt-4 space-y-4">
                        {sections[1].links.map(link => <li key={link.name}><Link to={link.href} className="text-base text-gray-400 hover:text-white">{link.name}</Link></li>)}
                    </ul>
                </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
                <div>
                    <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{sections[2].title}</h3>
                    <ul className="mt-4 space-y-4">
                        {sections[2].links.map(link => <li key={link.name}><Link to={link.href} className="text-base text-gray-400 hover:text-white">{link.name}</Link></li>)}
                    </ul>
                </div>
                <div className="mt-12 md:mt-0">
                    <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{sections[3].title}</h3>
                    <ul className="mt-4 space-y-4">
                        {sections[3].links.map(link => <li key={link.name}><Link to={link.href} className="text-base text-gray-400 hover:text-white">{link.name}</Link></li>)}
                    </ul>
                </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 text-center">&copy; {new Date().getFullYear()} SynthWave, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;