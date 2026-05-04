import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";

const SiteFooter = () => (
  <footer className="mt-12 border-t border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl lg:max-w-[1400px] px-4 lg:px-6 py-10">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="https://deluxecatering.com" className="inline-block">
              <img
                src="/logo.webp"
                alt="Deluxe Catering"
                className="h-[74px] w-[210px] object-contain"
              />
            </a>
            <div className="space-y-1">
              <p className="font-heading text-xl md:text-2xl font-bold text-slate-900">Deluxe Catering</p>
              <p className="text-sm text-slate-600">
                Full Service, Full Flavor, Fully Kosher
              </p>
            </div>
            <div className="inline-flex">
              <img
                src="/keystoneklogo2-120.png"
                alt="Kosher certified"
                className="h-16 w-16 object-contain"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <p className="font-heading text-xl md:text-2xl font-bold text-slate-900">Quick Links</p>
            <div className="flex flex-col gap-2 text-sm md:text-base text-slate-900 underline decoration-slate-900 decoration-1">
              <a href="https://deluxecatering.com/wedding/">Wedding Events</a>
              <a href="https://deluxecatering.com/corporate-events/">Corporate Events</a>
              <a href="https://deluxecatering.com/about-us/">About Us</a>
              <a href="https://deluxecatering.com/frequently-asked-questions/">FAQ</a>
              <a href="https://deluxecatering.com/contact/">Request A Quote</a>
              <a href="https://deluxecatering.square.site/">Thanksgiving Catering</a>
            </div>
          </div>

          {/* Catering Services */}
          <div className="space-y-3">
            <p className="font-heading text-xl md:text-2xl font-bold text-slate-900">Catering Services</p>
            <div className="flex flex-col gap-2 text-sm md:text-base text-slate-900 underline decoration-slate-900 decoration-1">
              <a href="https://deluxecatering.com/kosher-catering/">Kosher Catering</a>
              <a href="https://deluxecatering.com/catering-sealed-kosher-meals/">Sealed Kosher Meals</a>
              <a
                href="https://indigo-coyote-7y2w.squarespace.com/s/Passover2025alaCarte.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Passover Catering
              </a>
              <a
                href="https://deluxecatering.com/wp-content/uploads/2025/10/deluxecateringkoshercertificate2025teuda.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Kosher Certificate 2025
              </a>
            </div>
          </div>

          {/* Venues */}
          <div className="space-y-3">
            <p className="font-heading text-xl md:text-2xl font-bold text-slate-900">Venues</p>
            <div className="flex flex-col gap-2 text-sm md:text-base text-slate-900 underline decoration-slate-900 decoration-1">
              <a href="https://deluxecatering.com/venues/">Pennsylvania</a>
              <a href="https://deluxecatering.com/venues/">New Jersey</a>
              <a href="https://deluxecatering.com/venues/">New York</a>
              <a href="https://deluxecatering.com/venues/">Maryland</a>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4 text-sm text-slate-900">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-slate-900" />
              <a className="underline decoration-slate-900" href="mailto:Info@DeluxeCatering.com">
                Info@DeluxeCatering.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-slate-900" />
              <a className="underline decoration-slate-900" href="tel:2152149859">
                (215) 214-9859
              </a>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="h-5 w-5 text-slate-900" />
              <span className="underline decoration-slate-900">
                3489 Ridge Ave, Philadelphia, PA 19132
              </span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white hover:border-slate-900"
                href="https://www.facebook.com/DeluxeCateringPhiladelphia"
                target="_blank"
                rel="noreferrer"
              >
                <Facebook className="h-5 w-5 text-slate-900" />
              </a>
              <a
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white hover:border-slate-900"
                href="https://www.instagram.com/deluxecateringphilly/"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="h-5 w-5 text-slate-900" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-slate-900 pt-6  text-slate-900 text-center">
          © {new Date().getFullYear()} Deluxe Catering · All Rights Reserved
        </div>
      </div>
    </div>
  </footer>
);

export default SiteFooter;






