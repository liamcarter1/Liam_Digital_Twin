export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-sm bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center text-black font-bold text-[10px]">
            LC
          </div>
          <span className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} Liam Carter. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/liam-carter-82391325"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent transition-colors text-sm"
          >
            LinkedIn
          </a>
          <a
            href="mailto:liam.carter1@ntlworld.com"
            className="text-text-muted hover:text-accent transition-colors text-sm"
          >
            Email
          </a>
          <span className="text-text-muted/50 text-xs font-mono">
            Built with Next.js
          </span>
        </div>
      </div>
    </footer>
  );
}
