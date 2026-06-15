const links = ["About", "Apartments", "Gallery", "Infrastructure", "Contact"];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-aurelia-dark py-14">
      <div className="container-pad grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <a href="#" className="focus-ring font-display text-4xl font-bold tracking-[0.18em] text-aurelia-ivory">
            AURELIA
          </a>
          <p className="mt-5 max-w-sm leading-7 text-aurelia-muted">
            A premium residential complex with panoramic apartments, a private
            courtyard and concierge-level city living.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-aurelia-gold">Navigation</h3>
          <div className="mt-5 grid gap-3">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="focus-ring text-aurelia-muted transition hover:text-aurelia-ivory">
                {link}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-aurelia-gold">Contact</h3>
          <div className="mt-5 grid gap-3 text-aurelia-muted">
            <p>+44 20 7946 0184</p>
            <p>advisor@aurelia-residence.com</p>
            <p>21 Aurelia Avenue, City Centre</p>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-aurelia-gold">Social</h3>
          <div className="mt-5 grid gap-3">
            {["Instagram", "LinkedIn", "YouTube"].map((item) => (
              <a key={item} href="#" className="focus-ring text-aurelia-muted transition hover:text-aurelia-ivory">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container-pad mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-aurelia-muted md:flex-row">
        <p>© 2026 Aurelia Residence. All rights reserved.</p>
        <p>Project presentation. Prices and availability are indicative.</p>
      </div>
    </footer>
  );
}
