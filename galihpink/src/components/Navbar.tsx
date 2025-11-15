import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Education", path: "/education" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo with Animation */}
          <Link to="/" className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            <div className="relative flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary group-hover:animate-spin transition-all" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent group-hover:from-purple-500 group-hover:via-pink-500 group-hover:to-primary transition-all duration-500">
                Portfolio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              const hovered = hoveredLink === link.path;
              
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => setHoveredLink(link.path)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative group"
                >
                  {/* Glow effect background */}
                  <div 
                    className={cn(
                      "absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md transition-opacity duration-300",
                      active || hovered ? "opacity-30" : "opacity-0"
                    )}
                  />
                  
                  {/* Main button */}
                  <div 
                    className={cn(
                      "relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300",
                      active 
                        ? "bg-gradient-to-r from-primary/20 to-pink-500/20 text-primary shadow-md" 
                        : "text-foreground/80 hover:text-primary"
                    )}
                  >
                    {/* Background gradient on hover */}
                    {!active && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-pink-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    )}
                    
                    {/* Text */}
                    <span className="relative">{link.name}</span>
                    
                    {/* Bottom indicator line */}
                    <div 
                      className={cn(
                        "absolute -bottom-[21px] left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-pink-500 to-purple-500 transition-all duration-300",
                        active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                      )}
                    />
                    
                    {/* Top accent dot */}
                    {active && (
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full animate-pulse" />
                    )}
                  </div>
                </Link>
              );
            })}
            
            <Link to="/admin" className="ml-2">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300 animate-pulse" />
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="relative border-2 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg font-semibold"
                >
                  Admin
                </Button>
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button with Animation */}
          <button
            className="md:hidden relative group"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            <div className="relative p-2 rounded-lg border border-border/50 group-hover:border-primary/50 transition-colors">
              {isOpen ? (
                <X size={24} className="text-foreground group-hover:text-primary transition-colors" />
              ) : (
                <Menu size={24} className="text-foreground group-hover:text-primary transition-colors" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Navigation with Enhanced Styling */}
        {isOpen && (
          <div 
            className="md:hidden py-4 space-y-2 animate-fade-in"
            style={{
              animation: 'fadeIn 0.3s ease-out'
            }}
          >
            {navLinks.map((link, index) => {
              const active = isActive(link.path);
              
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block group"
                  style={{
                    animation: `slideIn 0.3s ease-out ${index * 50}ms backwards`
                  }}
                >
                  <div className="relative">
                    {/* Glow effect */}
                    <div 
                      className={cn(
                        "absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md transition-opacity duration-300",
                        active ? "opacity-30" : "opacity-0 group-hover:opacity-20"
                      )}
                    />
                    
                    {/* Main content */}
                    <div 
                      className={cn(
                        "relative px-4 py-3 rounded-lg font-medium text-sm transition-all duration-300",
                        active 
                          ? "bg-gradient-to-r from-primary/20 to-pink-500/20 text-primary shadow-md" 
                          : "text-foreground/80 group-hover:bg-gradient-to-r group-hover:from-primary/10 group-hover:to-pink-500/10 group-hover:text-primary"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span>{link.name}</span>
                        {active && (
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        )}
                      </div>
                    </div>
                    
                    {/* Left accent bar */}
                    <div 
                      className={cn(
                        "absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary to-pink-500 rounded-r-full transition-all duration-300",
                        active ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 group-hover:opacity-100 group-hover:scale-y-100"
                      )}
                    />
                  </div>
                </Link>
              );
            })}
            
            <Link 
              to="/admin" 
              onClick={() => setIsOpen(false)}
              className="block"
              style={{
                animation: `slideIn 0.3s ease-out ${navLinks.length * 50}ms backwards`
              }}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="relative w-full border-2 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300 font-semibold"
                >
                  Admin Panel
                </Button>
              </div>
            </Link>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;