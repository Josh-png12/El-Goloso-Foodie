import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#"
          className="font-display text-xl text-cream/60 hover:text-cream transition-colors"
        >
          El Goloso<span className="text-gold">.</span>
        </a>
        <p className="text-xs text-cream/30 font-nunito text-center">
          © 2025 El Goloso Foodie · {SITE.location}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/30 hover:text-cream transition-colors text-xs font-nunito"
          >
            Instagram
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/30 hover:text-cream transition-colors text-xs font-nunito"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
