import { Link } from "wouter";
import { Logo } from "@/components/ui/logo";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "KPI Definition", href: "/services" },
    { name: "Custom Dashboards", href: "/services" },
    { name: "Monthly Insights", href: "/services" },
  ];

  return (
    <footer className="bg-neutral-900 dark:bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Logo className="text-sky-400" />
              <div className="font-oswald font-bold text-xl">RootCauseAnalyzers</div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Practical Data Analytics for Small Businesses. We help you turn data into clear next steps.
            </p>
            <p className="text-sm text-gray-400">
              Ontario, Canada | hello@rootcauseanalyzers.com
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-oswald font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link key={link.name} href={link.href} data-testid={`link-footer-${link.name.toLowerCase()}`}>
                  <div className="block text-gray-300 hover:text-sky-400 transition-colors duration-200">
                    {link.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-oswald font-semibold mb-4">Services</h4>
            <div className="space-y-2">
              {services.map((service) => (
                <Link key={service.name} href={service.href} data-testid={`link-footer-service-${service.name.toLowerCase().replace(' ', '-')}`}>
                  <div className="block text-gray-300 hover:text-sky-400 transition-colors duration-200">
                    {service.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} RootCauseAnalyzers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
