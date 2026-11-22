import React from 'react';
import { Code2 } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';

export const Footer: React.FC = () => {
  const { setActiveTab } = useStudioStore();

  return (
    <footer className="border-t border-white/[0.08] light:border-black/[0.08] bg-[#0f0f10] light:bg-[#fafafa] py-10 px-4 sm:px-6 select-none transition-colors">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#85858b] light:text-[#737373]">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.08] light:border-black/[0.08] text-[#ededed] light:text-[#171717] flex items-center justify-center">
            <Code2 size={13} strokeWidth={1.5} />
          </div>
          <div>
            <span className="font-medium text-[#ededed] light:text-[#171717]">IconCraft</span>
            <span className="mx-2">•</span>
            <span>MIT License</span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-4 text-[#85858b] light:text-[#737373]">
          <button
            onClick={() => setActiveTab('icons')}
            className="hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
          >
            Icons
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className="hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
          >
            Docs
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className="hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
          >
            FAQ
          </button>
          <button
            onClick={() => setActiveTab('contribute')}
            className="hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
          >
            Contribute
          </button>
          <button
            onClick={() => setActiveTab('releases')}
            className="hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
          >
            Releases
          </button>
          <a
            href="https://www.npmjs.com/package/iconcraft-icons"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#ededed] light:hover:text-[#171717] transition-colors"
          >
            npm
          </a>
          <a
            href="https://github.com/raunak-chaurasiya/Iconcraft"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#ededed] light:hover:text-[#171717] transition-colors"
          >
            GitHub
          </a>
        </div>

        {/* Author */}
        <div className="flex items-center gap-1 text-[#85858b] light:text-[#737373]">
          <span>By</span>
          <a
            href="https://github.com/raunak-chaurasiya"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#ededed] light:text-[#171717] hover:underline"
          >
            Raunak Chaurasiya
          </a>
        </div>
      </div>
    </footer>
  );
};
