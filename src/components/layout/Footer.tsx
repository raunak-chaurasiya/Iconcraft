import React from 'react';
import { Code2 } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';

export const Footer: React.FC = () => {
  const { setActiveTab } = useStudioStore();

  return (
    <footer className="border-t border-zinc-800/80 light:border-zinc-200 bg-zinc-950/60 light:bg-zinc-50/60 py-10 px-4 sm:px-6 select-none transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-zinc-500 light:text-zinc-500">
        {/* Brand & MIT info */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 light:text-emerald-600 flex items-center justify-center">
            <Code2 size={14} />
          </div>
          <div>
            <span className="font-semibold text-zinc-300 light:text-zinc-800">IconCraft Studio</span>
            <span className="mx-2">•</span>
            <span>MIT License</span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center gap-5 text-zinc-400 light:text-zinc-600">
          <button
            onClick={() => setActiveTab('icons')}
            className="hover:text-zinc-100 light:hover:text-zinc-900 transition-colors cursor-pointer"
          >
            Icons
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className="hover:text-zinc-100 light:hover:text-zinc-900 transition-colors cursor-pointer"
          >
            Docs
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className="hover:text-zinc-100 light:hover:text-zinc-900 transition-colors cursor-pointer"
          >
            FAQ
          </button>
          <button
            onClick={() => setActiveTab('contribute')}
            className="hover:text-zinc-100 light:hover:text-zinc-900 transition-colors cursor-pointer"
          >
            Contribute
          </button>
          <button
            onClick={() => setActiveTab('releases')}
            className="hover:text-zinc-100 light:hover:text-zinc-900 transition-colors cursor-pointer"
          >
            Releases
          </button>
          <a
            href="https://www.npmjs.com/package/iconcraft-icons"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-400 light:text-emerald-600 transition-colors"
          >
            npm package
          </a>
          <a
            href="https://github.com/raunak-chaurasiya/Iconcraft"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-zinc-100 light:hover:text-zinc-900 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub</span>
          </a>
        </div>

        {/* Author / Credit */}
        <div className="flex items-center gap-1.5 text-zinc-500 light:text-zinc-600">
          <span>Crafted by</span>
          <a
            href="https://github.com/raunak-chaurasiya"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 light:text-zinc-800 hover:text-emerald-400 light:hover:text-emerald-600 font-medium transition-colors"
          >
            Raunak Chaurasiya
          </a>
        </div>
      </div>
    </footer>
  );
};
