import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { GraduationCap, Calendar, Award, BookOpen, Sparkles } from "lucide-react";

const Education = () => {
  const { data: education, isLoading } = useQuery({
    queryKey: ['education'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('education')
        .select('*')
        .order('sort_order', { ascending: true });
      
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
          <p className="text-muted-foreground animate-pulse">Loading education...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block relative mb-6">
              {/* Floating icon decoration */}
              <div className="absolute -top-8 -right-8 bg-primary/10 p-3 rounded-full animate-bounce">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-pink-500/10 p-3 rounded-full animate-bounce delay-300">
                <BookOpen className="w-6 h-6 text-pink-500" />
              </div>
              
              {/* Main icon */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-full blur-xl opacity-50 animate-pulse" />
                <div className="relative bg-gradient-to-br from-primary to-pink-500 p-6 rounded-full">
                  <GraduationCap className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="gradient-text inline-block animate-gradient bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent bg-[length:200%_auto]">
                Education
              </span>
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-pink-500 rounded-full mx-auto mb-4 animate-pulse" />
            <p className="text-lg text-muted-foreground">My academic journey and achievements</p>
          </div>

          {education && education.length > 0 ? (
            <div className="relative">
              {/* Vertical Timeline Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-pink-500 to-purple-500 opacity-30 hidden md:block" />
              
              <div className="space-y-12">
                {education.map((edu, index) => (
                  <div
                    key={edu.id}
                    className={`relative animate-fade-in ${
                      index % 2 === 0 ? 'md:pr-[calc(50%+3rem)]' : 'md:pl-[calc(50%+3rem)] md:ml-auto'
                    }`}
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:block absolute top-8 left-1/2 -translate-x-1/2 z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary rounded-full blur-md animate-pulse" />
                        <div className="relative w-4 h-4 bg-gradient-to-br from-primary to-pink-500 rounded-full border-4 border-background" />
                      </div>
                    </div>

                    <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                      {/* Card glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Top accent line */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-pink-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                      
                      <div className="relative p-6 md:p-8">
                        <div className="flex flex-col md:flex-row gap-6">
                          {/* Image/Icon Section */}
                          <div className="relative group/img">
                            {edu.image_url ? (
                              <div className="relative w-24 h-24 md:w-28 md:h-28">
                                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-xl blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300" />
                                <img
                                  src={edu.image_url}
                                  alt={edu.institution}
                                  className="relative w-full h-full rounded-xl object-cover border-2 border-primary/30 group-hover:border-primary transition-all duration-300 group-hover:scale-105"
                                />
                              </div>
                            ) : (
                              <div className="relative w-24 h-24 md:w-28 md:h-28">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-pink-500/20 rounded-xl blur-md" />
                                <div className="relative w-full h-full rounded-xl bg-gradient-to-br from-primary/10 to-pink-500/10 flex items-center justify-center border-2 border-primary/30 group-hover:border-primary transition-all duration-300 group-hover:scale-105">
                                  <GraduationCap className="w-12 h-12 text-primary group-hover:animate-pulse" />
                                </div>
                              </div>
                            )}
                            
                            {/* Floating award badge */}
                            <div className="absolute -top-2 -right-2 bg-gradient-to-br from-primary to-pink-500 p-1.5 rounded-full shadow-lg animate-bounce">
                              <Award className="w-4 h-4 text-white" />
                            </div>
                          </div>
                          
                          {/* Content Section */}
                          <div className="flex-1 space-y-3">
                            {/* Degree with icon */}
                            <div className="flex items-start gap-2">
                              <BookOpen className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                              <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
                                {edu.degree}
                              </h3>
                            </div>
                            
                            {/* Institution */}
                            <p className="text-lg md:text-xl font-semibold text-foreground/90 pl-7">
                              {edu.institution}
                            </p>
                            
                            {/* Date with calendar icon */}
                            <div className="flex items-center gap-2 pl-7">
                              <Calendar className="w-4 h-4 text-muted-foreground" />
                              <p className="text-sm font-medium text-muted-foreground">
                                {edu.start_year} - {edu.end_year || 'Present'}
                              </p>
                              {!edu.end_year && (
                                <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-full animate-pulse">
                                  Current
                                </span>
                              )}
                            </div>
                            
                            {/* Description */}
                            {edu.description && (
                              <div className="relative pl-7 pt-2">
                                <div className="absolute left-7 top-4 bottom-0 w-px bg-gradient-to-b from-primary/30 to-transparent" />
                                <p className="text-muted-foreground leading-relaxed pl-4 border-l-2 border-primary/20 group-hover:border-primary/40 transition-colors duration-300">
                                  {edu.description}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <Card className="relative overflow-hidden">
              {/* Empty state background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-pink-500/5" />
              
              <div className="relative p-12 md:p-16 text-center">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" />
                  <div className="relative bg-gradient-to-br from-primary/10 to-pink-500/10 p-8 rounded-full">
                    <GraduationCap className="w-16 h-16 text-primary opacity-50" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Education Records Yet</h3>
                <p className="text-muted-foreground">
                  Your educational journey will appear here
                </p>
              </div>
            </Card>
          )}
        </div>
      </main>

    </div>
  );
};

export default Education;