import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Github, Linkedin, Twitter, Mail, MapPin, Phone, Sparkles, Code2, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

const Home = () => {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profile')
        .select('*')
        .single();
      
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/30 rounded-full animate-spin mx-auto mb-4" />
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4 absolute top-0 left-1/2 -translate-x-1/2" />
          </div>
          <p className="text-muted-foreground animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Hero Section */}
          <div className="text-center space-y-8 mb-20">
            {/* Profile Image with Advanced Styling */}
            {profile?.image_url && (
              <div className="relative w-56 h-56 mx-auto mb-8 group animate-fade-in">
                {/* Outer rotating gradient ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-pink-500 to-purple-500 opacity-75 blur-md group-hover:opacity-100 group-hover:blur-lg transition-all duration-500 animate-spin-slow" />
                
                {/* Middle static ring */}
                <div className="absolute inset-1 rounded-full bg-gradient-to-br from-primary/20 to-pink-500/20 animate-pulse" />
                
                {/* Inner frame */}
                <div className="absolute inset-3 rounded-full bg-background shadow-2xl" />
                
                {/* Photo with hover effect */}
                <img
                  src={profile.image_url}
                  alt={profile.name}
                  className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] rounded-full object-cover shadow-elegant transform group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Floating sparkle icon */}
                <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground p-2 rounded-full shadow-lg animate-bounce">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            )}
            
            {/* Text Content with Staggered Animation */}
            <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="inline-block">
                <h1 className="text-5xl md:text-7xl font-bold mb-2 tracking-tight">
                  Hi, I'm{" "}
                  <span className="gradient-text inline-block animate-gradient bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent bg-[length:200%_auto]">
                    {profile?.name}
                  </span>
                </h1>
                <div className="h-1 w-32 bg-gradient-to-r from-primary to-pink-500 rounded-full mx-auto animate-pulse" />
              </div>
              
              <div className="flex items-center justify-center gap-3 text-2xl md:text-3xl text-primary font-semibold animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <Code2 className="w-8 h-8 animate-pulse" />
                <span>{profile?.title}</span>
                <Briefcase className="w-8 h-8 animate-pulse" />
              </div>
            </div>
            
            {/* Bio with Card Background */}
            {profile?.bio && (
              <div className="animate-fade-in max-w-3xl mx-auto" style={{ animationDelay: '0.6s' }}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                  <div className="relative bg-background/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 shadow-xl">
                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                      {profile.bio}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Info Cards */}
            <div className="flex flex-wrap justify-center gap-4 mt-10 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              {profile?.email && (
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition-all duration-300" />
                  <div className="relative flex items-center gap-3 px-6 py-3 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <Mail className="w-5 h-5 text-primary group-hover:animate-pulse" />
                    <span className="text-sm font-medium">{profile.email}</span>
                  </div>
                </div>
              )}
              {profile?.phone && (
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition-all duration-300" />
                  <div className="relative flex items-center gap-3 px-6 py-3 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <Phone className="w-5 h-5 text-primary group-hover:animate-pulse" />
                    <span className="text-sm font-medium">{profile.phone}</span>
                  </div>
                </div>
              )}
              {profile?.location && (
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition-all duration-300" />
                  <div className="relative flex items-center gap-3 px-6 py-3 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <MapPin className="w-5 h-5 text-primary group-hover:animate-pulse" />
                    <span className="text-sm font-medium">{profile.location}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Social Links with Enhanced Hover Effects */}
            <div className="flex justify-center gap-6 mt-12 animate-fade-in" style={{ animationDelay: '1s' }}>
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-all duration-300 animate-pulse" />
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="relative hover-glow border-2 hover:border-primary/60 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  >
                    <Github className="w-6 h-6" />
                  </Button>
                </a>
              )}
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-all duration-300 animate-pulse" />
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="relative hover-glow border-2 hover:border-primary/60 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  >
                    <Linkedin className="w-6 h-6" />
                  </Button>
                </a>
              )}
              {profile?.twitter_url && (
                <a
                  href={profile.twitter_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-all duration-300 animate-pulse" />
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="relative hover-glow border-2 hover:border-primary/60 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  >
                    <Twitter className="w-6 h-6" />
                  </Button>
                </a>
              )}
            </div>

            {/* Call to Action */}
            <div className="mt-16 animate-fade-in" style={{ animationDelay: '1.2s' }}>
              <div className="relative group inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-pink-500 to-purple-500 rounded-full blur-lg group-hover:blur-xl transition-all duration-300 opacity-75 group-hover:opacity-100 animate-pulse" />
                <Button 
                  size="lg" 
                  className="relative bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform group-hover:scale-105 transition-all duration-300"
                >
                  <span>Let's Work Together</span>
                  <Sparkles className="w-5 h-5 ml-2 animate-pulse" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      
    </div>
  );
};

export default Home;