export default function Navbar({ onOpenContact }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-dark-bg/80 backdrop-blur-md border-b border-gray-800/80 px-6 py-4 flex items-center justify-between">
      {/* Logo / Name */}
      <a href="#" className="font-mono text-base font-bold text-white tracking-wider">
        PORTFOLIO<span className="text-accent">.NET</span>
      </a>

      {/* Menu Links */}
      <div className="hidden md:flex items-center space-x-8 text-xs font-medium text-gray-300">
        <a href="#about" className="hover:text-accent transition-colors">Tentang</a>
        <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
        <a href="#experience" className="hover:text-accent transition-colors">Pengalaman</a>
        <a href="#projects" className="hover:text-accent transition-colors">Proyek</a>
        <a href="#certificates" className="hover:text-accent transition-colors">Sertifikat</a>
      </div>

      {/* Tombol Hubungi Saya */}
      <button 
        onClick={onOpenContact}
        className="px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold hover:bg-accent hover:text-dark-bg transition-all duration-300"
      >
        Hubungi Saya
      </button>
    </nav>
  );
}