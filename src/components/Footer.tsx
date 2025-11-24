import { MapPin, Clock, Mail, Phone, Facebook, Instagram, ShoppingBag } from "lucide-react";

const Footer = () => {
  return (
    <footer id="tentang" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Section - Address & Map */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-4">Lokasi Kami</h3>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
              <p className="leading-relaxed">
                Jl. Teuku Umar No.55, Surabaya, Kec. Kedaton, 
                Kota Bandar Lampung, Lampung 35132
              </p>
            </div>

            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.034805990722!2d105.26503731476858!3d-5.408408896017089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e40dae0d2a4e5d7%3A0x5e5e5e5e5e5e5e5e!2sJl.%20Teuku%20Umar%20No.55%2C%20Surabaya%2C%20Kec.%20Kedaton%2C%20Kota%20Bandar%20Lampung%2C%20Lampung%2035132!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Griyacom Location"
              ></iframe>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold mb-2">Jam Operasional:</p>
                <p>Setiap Hari 08.00 - 20.00 WIB</p>
              </div>
            </div>
          </div>

          {/* Right Section - Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-4">Hubungi Kami</h3>
            
            <div className="space-y-4">
              <a
                href="mailto:info@griyacom.com"
                className="flex items-center gap-3 hover:text-accent-foreground transition-colors group"
              >
                <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span>sample@gmail.com</span>
              </a>

              <a
                href="https://wa.me/6285273506129"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-accent-foreground transition-colors group"
              >
                <Phone className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span>+62 852-7350-6129</span>
              </a>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Ikuti Kami</h4>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com/griyacom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-primary-foreground/10 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="https://instagram.com/griyacom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-primary-foreground/10 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/80">
                © 2025 Griyacom. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
