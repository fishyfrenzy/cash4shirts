import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import Link from "next/link";
import {
  BUYER_PHONE_DISPLAY,
  BUYER_PHONE_TEL,
  CONTACT_EMAIL,
} from "@/lib/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container-wide py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              Cash<span className="text-money-light">4</span>Shirts
            </h3>
            <p className="text-gray-300 text-base leading-relaxed">
              We buy vintage Harley-Davidson and band/concert t-shirts from the
              1970s, 80s, and 90s. Fair buyout prices, fast payment, and zero
              seller fees.
            </p>
          </div>

          {/* Seller Guides */}
          <div>
            <h4 className="text-xl font-bold mb-4">Seller Guides</h4>
            <ul className="space-y-2 text-base">
              <li>
                <Link
                  href="/quote"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  Get a Free Cash Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  What We Pay (Pricing)
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-harley-shirts"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  Sell Harley Shirts
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-band-shirts"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  Sell Band &amp; Concert Shirts
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-vintage-shirts-by-mail"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  Sell by Mail (Prepaid Shipping)
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-estate-collections"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  Sell Estate Lots (50+ Shirts)
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  Compare vs. WyCo &amp; eBay
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-300 hover:text-white transition-colors no-underline"
                >
                  Identification Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-base">
              <a
                href={`tel:${BUYER_PHONE_TEL}`}
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors no-underline"
              >
                <Phone size={18} className="text-money-light" />
                Call {BUYER_PHONE_DISPLAY}
              </a>
              <a
                href={`sms:${BUYER_PHONE_TEL}`}
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors no-underline"
              >
                <MessageSquare size={18} className="text-money-light" />
                Text Photos: {BUYER_PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors no-underline"
              >
                <Mail size={18} className="text-money-light" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-xl font-bold mb-4">Where We Buy</h4>
            <div className="space-y-3 text-base">
              <Link
                href="/indianapolis"
                className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors no-underline"
              >
                <MapPin size={18} className="text-money-light mt-1 flex-shrink-0" />
                <span>Indiana &amp; Indianapolis (Local Cash Pickup)</span>
              </Link>
              <Link
                href="/florida"
                className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors no-underline"
              >
                <MapPin size={18} className="text-money-light mt-1 flex-shrink-0" />
                <span>Florida (Local Cash Pickup)</span>
              </Link>
              <Link
                href="/sell-vintage-shirts-by-mail"
                className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors no-underline"
              >
                <MapPin size={18} className="text-money-light mt-1 flex-shrink-0" />
                <span>Nationwide (Free Prepaid Insured Shipping)</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-base">
            &copy; {currentYear} Cash 4 Shirts. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-gray-400 hover:text-white transition-colors no-underline text-base"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-400 hover:text-white transition-colors no-underline text-base"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
