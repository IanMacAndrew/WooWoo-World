import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="relative bg-foreground text-background">
    <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-14">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Wordmark + tagline */}
        <div className="col-span-12 md:col-span-5 min-w-0 w-full">
          <div className="text-2xl font-bold tracking-tight text-background">
            WooWoo<span className="text-gold">World</span>
          </div>
          <p className="text-background/70 leading-relaxed mt-4 max-w-sm break-words">
            Strategy-led AI consulting and training — engineered for your role,
            tailored to your business.
          </p>
        </div>

        {/* Quick links */}
        <div className="col-span-12 md:col-span-7 min-w-0 w-full">
          <h4 className="font-black text-sm tracking-widest uppercase text-background/60 mb-4">
            Quick Links
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3 min-w-0 w-full">
            <a
              href="https://book.woowoo.world"
              className="text-background/80 hover:text-background transition-colors text-sm font-medium underline underline-offset-4 break-words min-w-0"
            >
              Book a session
            </a>
            <a
              href="https://book.woowoo.world/leaderboard"
              className="text-background/80 hover:text-background transition-colors text-sm font-medium underline underline-offset-4 break-words min-w-0"
            >
              Sales leaderboard
            </a>
            <a
              href="https://book.woowoo.world/refer"
              className="text-background/80 hover:text-background transition-colors text-sm font-medium underline underline-offset-4 break-words min-w-0"
            >
              Refer a contact
            </a>
            <Link
              to="/legal/privacy-policy"
              className="text-background/80 hover:text-background transition-colors text-sm font-medium underline underline-offset-4 break-words min-w-0"
            >
              Privacy Policy
            </Link>
            <Link
              to="/legal/terms-of-service"
              className="text-background/80 hover:text-background transition-colors text-sm font-medium underline underline-offset-4 break-words min-w-0"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/20 pt-8 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-sm text-background/70">
            <div>© {new Date().getFullYear()} WooWoo World Sdn. Bhd.. All rights reserved.</div>
            <div className="text-background/50 text-xs mt-1">
              Company No.: 202501029350 (1630762-X)
            </div>
          </div>
          <div className="text-sm text-background/70 break-words md:text-right">
            SO-26-02, Menara 1, No. 3, Jalan Bangsar, KL Eco City, 59200 Kuala
            Lumpur, W.P. Kuala Lumpur
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
