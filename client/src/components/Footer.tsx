import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";
import { Link } from "wouter";
import { EXPORT_ENQUIRY_EMAIL } from "@/config/site";
import { openAnalyticsPreferences } from "@/lib/analytics";

/**
 * Footer Component
 * Design: Professional B2B Export Showcase
 * - Corporate footer with business contact details
 * - Professional tone, minimal design
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Supply & Demand Worldwide Ltd
            </h3>
            <p className="text-sm text-background/80 mb-6">
              Manufacturer of BorgaFoods Ghanaian staple foods and export
              partner for selected products from trusted Ghanaian production
              partners.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-background/70 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://supplyanddmand.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-background/70 transition-colors"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="hover:text-background/70 transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/export-solutions"
                  className="hover:text-background/70 transition-colors"
                >
                  Export Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/export/gari-and-kokonte"
                  className="hover:text-background/70 transition-colors"
                >
                  Gari &amp; Kokonte Export
                </Link>
              </li>
              <li>
                <Link
                  href="/wholesale"
                  className="hover:text-background/70 transition-colors"
                >
                  Wholesale & Distribution
                </Link>
              </li>
              <li>
                <Link
                  href="/export"
                  className="hover:text-background/70 transition-colors"
                >
                  Export & Compliance
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-background/70 transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-background/70 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+233555362208">Phone: +233 555 362 208</a>
                  <a className="block text-background/70" href="https://wa.me/233270623223">
                    WhatsApp: +233 270 623 223
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <a
                  href={`mailto:${EXPORT_ENQUIRY_EMAIL}`}
                  className="hover:text-background/70 transition-colors"
                >
                  {EXPORT_ENQUIRY_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p>Sakumono Estate Junction Site 8</p>
                  <p>BM550 JUPITER RD, GT-280-7293</p>
                  <p className="text-background/70">Tema, Ghana</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <p className="text-center text-sm text-background/70">
            © {currentYear} Supply & Demand Worldwide Ltd. All rights reserved.
            | Professional Export Solutions
          </p>
          <p className="mt-3 text-center text-sm">
            <button
              type="button"
              onClick={openAnalyticsPreferences}
              className="text-background/70 underline underline-offset-4 hover:text-background"
            >
              Analytics preferences
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
