import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { ExternalLink, Github, FolderOpen, Sparkles, Rocket, Code, Star, AlertCircle } from "lucide-react";
import { useState } from "react";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  
  const { data: projects, isLoading, error } = useQuery({
    queryKey: ['projects'],
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Fetches projects from Supabase.
 *
 * It selects all columns from the `projects` table, ordered by `sort_order` in ascending order.
 *
 * @throws {Error} If there is an error while fetching the projects.
 * @returns {Promise<Project[]>} A promise that resolves with an array of projects.
 */
/*******  9a41a9b4-eb7c-4533-90b5-83659a189d08  *******/    queryFn: async () => {
      console.log('Fetching projects...'); // Debug log
      
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true });
      
      console.log('Projects data:', data); // Debug log
      console.log('Projects error:', error); // Debug log
      
      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }
      return data;
    },
  });

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <main className="container mx-auto px-4 pt-24 pb-16">
          <Card className="p-8 bg-destructive/10 border-destructive/50">
            <div className="flex items-center gap-4">
              <AlertCircle className="w-8 h-8 text-destructive" />
              <div>
                <h3 className="text-xl font-semibold text-destructive mb-2">Error Loading Projects</h3>
                <p className="text-muted-foreground">
                  {error instanceof Error ? error.message : 'Failed to load projects'}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Possible issues:
                </p>
                <ul className="text-sm text-muted-foreground list-disc list-inside mt-1">
                  <li>Supabase connection not configured</li>
                  <li>Table 'projects' doesn't exist</li>
                  <li>RLS policies blocking access</li>
                </ul>
              </div>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/30 rounded-full animate-spin mx-auto mb-4" />
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4 absolute top-0 left-1/2 -translate-x-1/2" />
          </div>
          <p className="text-muted-foreground animate-pulse">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }} />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '500ms' }} />
      </div>

      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block relative mb-6">
              {/* Floating decorative icons */}
              <div className="absolute -top-8 -right-8 bg-primary/10 p-3 rounded-full animate-bounce">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-pink-500/10 p-3 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}>
                <Rocket className="w-6 h-6 text-pink-500" />
              </div>
              
              {/* Main icon */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-full blur-xl opacity-50 animate-pulse" />
                <div className="relative bg-gradient-to-br from-primary to-pink-500 p-6 rounded-full">
                  <FolderOpen className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="gradient-text inline-block bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-pink-500 rounded-full mx-auto mb-4 animate-pulse" />
            <p className="text-lg text-muted-foreground">
              Showcasing my recent work and achievements
            </p>
            
            {/* Debug Info - Remove in production */}
            <div className="mt-4 text-sm text-muted-foreground">
              Total Projects: {projects?.length || 0}
            </div>
          </div>

          {/* Projects Grid or Empty State */}
          {projects && projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => {
                const isHovered = hoveredProject === project.id;
                
                return (
                  <Card
                    key={project.id}
                    className="group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-3"
                    style={{ 
                      animationDelay: `${index * 100}ms`,
                      animation: 'fadeIn 0.5s ease-out forwards'
                    }}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                  >
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-pink-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    
                    {/* Image Section */}
                    {project.image_url ? (
                      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/5 to-pink-500/5">
                        {/* Image overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                        
                        <img
                          src={project.image_url}
                          alt={project.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                          onError={(e) => {
                            // Fallback if image fails to load
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        
                        {/* Floating badge */}
                        <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-primary to-pink-500 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Star className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="relative h-56 bg-gradient-to-br from-primary/10 to-pink-500/10 flex items-center justify-center">
                        <div className="relative">
                          <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" />
                          <Code className="relative w-20 h-20 text-primary opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                        </div>
                      </div>
                    )}
                    
                    {/* Content Section */}
                    <div className="relative p-6 space-y-4">
                      {/* Background glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative">
                        {/* Title */}
                        <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent group-hover:from-pink-500 group-hover:to-purple-500 transition-all duration-300">
                          {project.title}
                        </h3>
                        
                        {/* Description */}
                        {project.description && (
                          <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                            {project.description}
                          </p>
                        )}
                        
                        {/* Technologies */}
                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="group/tech relative px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-300 hover:scale-110"
                              >
                                {/* Background with gradient border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-full opacity-20 group-hover/tech:opacity-30 transition-opacity" />
                                <div className="absolute inset-[1px] bg-background rounded-full" />
                                
                                {/* Text */}
                                <span className="relative bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
                                  {tech}
                                </span>
                              </span>
                            ))}
                          </div>
                        )}
                        
                        {/* Action Buttons */}
                        <div className="flex gap-3">
                          {project.project_url && (
                            <a
                              href={project.project_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 group/btn"
                            >
                              <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md opacity-0 group-hover/btn:opacity-75 transition-opacity duration-300" />
                                <Button 
                                  className="relative w-full bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white font-semibold shadow-lg transform group-hover/btn:scale-105 transition-all duration-300"
                                >
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  View Project
                                </Button>
                              </div>
                            </a>
                          )}
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/btn"
                            >
                              <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-lg blur-md opacity-0 group-hover/btn:opacity-75 transition-opacity duration-300" />
                                <Button 
                                  variant="outline" 
                                  size="icon"
                                  className="relative border-2 hover:border-primary/60 transition-all duration-300 hover:scale-110"
                                >
                                  <Github className="w-5 h-5" />
                                </Button>
                              </div>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Corner decoration */}
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-primary/5 to-transparent rounded-tl-full transform translate-x-16 translate-y-16 group-hover:translate-x-12 group-hover:translate-y-12 transition-transform duration-500" />
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="relative overflow-hidden">
              {/* Empty state background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-pink-500/5" />
              
              <div className="relative p-12 md:p-16 text-center">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" />
                  <div className="relative bg-gradient-to-br from-primary/10 to-pink-500/10 p-8 rounded-full">
                    <FolderOpen className="w-16 h-16 text-primary opacity-50" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Projects Yet</h3>
                <p className="text-muted-foreground">
                  Your amazing projects will be showcased here. Add your first project to get started!
                </p>
              </div>
            </Card>
          )}
        </div>
      </main>
      
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Projects;