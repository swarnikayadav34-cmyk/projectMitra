import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart } from 'lucide-react';
import { Github, Twitter, Linkedin } from './Icons';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200/80 pt-12 pb-8 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-100">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                Project<span className="text-indigo-600">Mitra</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed">
              "Find Your Team. Build Your Ideas. Create Your Future."
            </p>
            <p className="text-xs text-slate-400">
              The premier cross-college collaboration ecosystem empowering engineers, designers, and innovators to build impactful real-world software.
            </p>
          </div>

          {/* Platform Navigation */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/projects" className="hover:text-indigo-600 transition-colors">
                  Explore Projects
                </Link>
              </li>
              <li>
                <Link to="/teammates" className="hover:text-indigo-600 transition-colors">
                  Find Teammates
                </Link>
              </li>
              <li>
                <Link to="/ai-generator" className="hover:text-indigo-600 transition-colors">
                  AI Project Idea Generator
                </Link>
              </li>
              <li>
                <Link to="/create-project" className="hover:text-indigo-600 transition-colors">
                  Post a Project
                </Link>
              </li>
              <li>
                <Link to="/my-teams" className="hover:text-indigo-600 transition-colors">
                  Team Task Workspaces
                </Link>
              </li>
            </ul>
          </div>

          {/* Innovation Domains */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Domains
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="hover:text-indigo-600 cursor-pointer transition-colors">
                  Healthcare AI & Biotech
                </span>
              </li>
              <li>
                <span className="hover:text-indigo-600 cursor-pointer transition-colors">
                  CleanTech & IoT Sensing
                </span>
              </li>
              <li>
                <span className="hover:text-indigo-600 cursor-pointer transition-colors">
                  Web3, DeFi & Cryptography
                </span>
              </li>
              <li>
                <span className="hover:text-indigo-600 cursor-pointer transition-colors">
                  EdTech & Peer Learning
                </span>
              </li>
              <li>
                <span className="hover:text-indigo-600 cursor-pointer transition-colors">
                  Robotics, ROS & Vision
                </span>
              </li>
            </ul>
          </div>

          {/* Community & Safety */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Campus Network
            </h4>
            <p className="text-xs text-slate-500 mb-3 leading-relaxed">
              Connecting 5,000+ ambitious student makers from IITs, NITs, BITS, and premier technological institutes nationwide.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600 hover:bg-slate-50 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-sky-500 hover:bg-slate-50 transition-colors"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} ProjectMitra. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-500">
            <span>Built with passion for student innovators</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
