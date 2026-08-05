const Footer = () => (
  <footer className="border-t border-border py-8 mt-20">
    <div className="container mx-auto text-center">
      <p className="text-muted-foreground text-sm mx-auto">
        © {new Date().getFullYear()} WooWoo World. All rights reserved.
      </p>
      <p className="text-muted-foreground/70 text-xs mt-1 mx-auto">
        Company No.: 202501029350 (1630762) (1630762-X)
      </p>
      <p className="text-muted-foreground/60 text-xs mt-2 mx-auto">
        www.woowoo.world
      </p>
    </div>
  </footer>
);

export default Footer;
