import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Code2, Sparkles, Star, TrendingUp, Zap } from "lucide-react";
import { useState, useEffect } from "react";

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  
  const { data: skills, isLoading } = useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('sort_order', { ascending: true });
      
      if (error) throw error;
      return data;
    },
  });

  // Group skills by category
  const groupedSkills = skills?.reduce((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  // Get proficiency level label and color
  const getProficiencyInfo = (proficiency: number) => {
    if (proficiency >= 90) return { label: 'Expert', color: 'from-green-500 to-emerald-500', icon: Star };
    if (proficiency >= 75) return { label: 'Advanced', color: 'from-blue-500 to-cyan-500', icon: TrendingUp };
    if (proficiency >= 60) return { label: 'Intermediate', color: 'from-purple-500 to-pink-500', icon: Zap };
    return { label: 'Beginner', color: 'from-orange-500 to-yellow-500', icon: Sparkles };
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/30 rounded-full animate-spin mx-auto mb-4" />
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4 absolute top-0 left-1/2 -translate-x-1/2" />
          </div>
          <p className="text-muted-foreground animate-pulse">Loading skills...</p>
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
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-500" />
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
              <div className="absolute -bottom-6 -left-6 bg-pink-500/10 p-3 rounded-full animate-bounce delay-300">
                <Zap className="w-6 h-6 text-pink-500" />
              </div>
              
              {/* Main icon */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-500 rounded-full blur-xl opacity-50 animate-pulse" />
                <div className="relative bg-gradient-to-br from-primary to-pink-500 p-6 rounded-full">
                  <Code2 className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="gradient-text inline-block animate-gradient bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent bg-[length:200%_auto]">
                Skills & Expertise
              </span>
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-pink-500 rounded-full mx-auto mb-4 animate-pulse" />
            <p className="text-lg text-muted-foreground">My technical competencies and proficiency levels</p>
          </div>

          {groupedSkills && Object.keys(groupedSkills).length > 0 ? (
            <div className="space-y-12">
              {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => (
                <div
                  key={category}
                  className="animate-fade-in"
                  style={{ animationDelay: `${categoryIndex * 100}ms` }}
                >
                  {/* Category Header */}
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent h-12 rounded-lg blur-lg" />
                    <div className="relative flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary/10 to-transparent rounded-lg border border-primary/20">
                      <div className="w-1 h-8 bg-gradient-to-b from-primary to-pink-500 rounded-full" />
                      <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
                        {category}
                      </h2>
                      <div className="ml-auto text-sm font-medium text-muted-foreground">
                        {categorySkills.length} {categorySkills.length === 1 ? 'skill' : 'skills'}
                      </div>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categorySkills.map((skill, skillIndex) => {
                      const proficiencyInfo = getProficiencyInfo(skill.proficiency);
                      const ProficiencyIcon = proficiencyInfo.icon;
                      const isHovered = hoveredSkill === skill.id;

                      return (
                        <Card
                          key={skill.id}
                          className="group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-fade-in"
                          style={{ animationDelay: `${categoryIndex * 100 + skillIndex * 50}ms` }}
                          onMouseEnter={() => setHoveredSkill(skill.id)}
                          onMouseLeave={() => setHoveredSkill(null)}
                        >
                          {/* Background gradient overlay */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${proficiencyInfo.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                          
                          {/* Top accent bar */}
                          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${proficiencyInfo.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                          
                          <div className="relative p-6">
                            {/* Header with icon and name */}
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3 flex-1">
                                {/* Skill Icon */}
                                <div className="relative">
                                  <div className={`absolute inset-0 bg-gradient-to-br ${proficiencyInfo.color} rounded-lg blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300`} />
                                  <div className="relative bg-gradient-to-br from-primary/10 to-pink-500/10 p-3 rounded-lg border border-primary/20 group-hover:border-primary/40 transition-all duration-300">
                                    {skill.icon ? (
                                      <span className="text-3xl">{skill.icon}</span>
                                    ) : (
                                      <Code2 className="w-7 h-7 text-primary" />
                                    )}
                                  </div>
                                </div>
                                
                                {/* Skill Name */}
                                <div className="flex-1">
                                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors duration-300">
                                    {skill.name}
                                  </h3>
                                  <div className="flex items-center gap-1.5">
                                    <ProficiencyIcon className={`w-3.5 h-3.5 bg-gradient-to-r ${proficiencyInfo.color} bg-clip-text text-transparent`} />
                                    <span className={`text-xs font-semibold bg-gradient-to-r ${proficiencyInfo.color} bg-clip-text text-transparent`}>
                                      {proficiencyInfo.label}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Proficiency Badge */}
                              <div className="relative">
                                <div className={`absolute inset-0 bg-gradient-to-r ${proficiencyInfo.color} rounded-full blur-md opacity-50`} />
                                <div className={`relative px-3 py-1 bg-gradient-to-r ${proficiencyInfo.color} rounded-full`}>
                                  <span className="text-white text-sm font-bold">
                                    {skill.proficiency}%
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Proficiency Bar */}
                            <div className="relative">
                              {/* Background bar */}
                              <div className="w-full h-3 bg-secondary/50 rounded-full overflow-hidden backdrop-blur-sm">
                                {/* Animated progress bar */}
                                <div
                                  className={`h-full bg-gradient-to-r ${proficiencyInfo.color} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
                                  style={{ 
                                    width: isHovered ? `${skill.proficiency}%` : '0%',
                                  }}
                                >
                                  {/* Shimmer effect */}
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                                </div>
                              </div>

                              {/* Percentage markers */}
                              <div className="flex justify-between mt-1 px-1">
                                <span className="text-xs text-muted-foreground">0%</span>
                                <span className="text-xs text-muted-foreground">50%</span>
                                <span className="text-xs text-muted-foreground">100%</span>
                              </div>
                            </div>

                            {/* Skill level description */}
                            <div className="mt-4 pt-4 border-t border-primary/10">
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {skill.proficiency >= 90 && "Mastery level with extensive practical experience"}
                                {skill.proficiency >= 75 && skill.proficiency < 90 && "Strong proficiency with deep understanding"}
                                {skill.proficiency >= 60 && skill.proficiency < 75 && "Solid working knowledge and experience"}
                                {skill.proficiency < 60 && "Foundational knowledge with room to grow"}
                              </p>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Card className="relative overflow-hidden">
              {/* Empty state background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-pink-500/5" />
              
              <div className="relative p-12 md:p-16 text-center">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" />
                  <div className="relative bg-gradient-to-br from-primary/10 to-pink-500/10 p-8 rounded-full">
                    <Code2 className="w-16 h-16 text-primary opacity-50" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Skills Added Yet</h3>
                <p className="text-muted-foreground">
                  Your technical skills will be showcased here
                </p>
              </div>
            </Card>
          )}
        </div>
      </main>

    </div>
  );
};

export default Skills;