import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "https://petabytz.com/" },
    { label: "Services", href: "https://petabytz.com" },
    { label: "Knowledge Hub", href: "https://petabytz.com/knowledge-hub" },
    { label: "Company", href: "https://petabytz.com/company" },
    { label: "Contact Us", href: "https://petabytz.com/contact-us" },
  ];

  const NavLink = ({ href, children, mobile = false }: { href: string; children: React.ReactNode; mobile?: boolean }) => (
    <a
      href={href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        location === href ? "text-primary" : "text-muted-foreground",
        mobile ? "text-lg py-2" : ""
      )}
    >
      {children}
    </a>
  );

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        isScrolled ? "glass h-16 shadow-sm" : "bg-transparent h-20"
      )}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-2xl tracking-tighter text-foreground">
          <div className="bg-white rounded-lg px-3 py-2 shadow-sm">
            <img 
              src="https://petabytz.com/images/logo/logo.png" 
              alt="PetaBytz Logo" 
              className="h-8 w-auto object-contain cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = 'https://petabytz.com/';
              }}
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink key={item.label} href={item.href}>
              {item.label}
            </NavLink>
          ))}
          <Button 
            variant="default" 
            size="sm" 
            className="bg-primary hover:bg-primary/90 rounded-full px-6"
            onClick={() => window.location.href = 'https://petabytz.com/contact-us'}
          >
            Get Started
          </Button>
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-10">
                {navItems.map((item) => (
                  <NavLink key={item.label} href={item.href} mobile>
                    {item.label}
                  </NavLink>
                ))}
                <Button 
                  className="w-full mt-4 rounded-full"
                  onClick={() => window.location.href = 'https://petabytz.com/contact-us'}
                >
                  Get Started
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
