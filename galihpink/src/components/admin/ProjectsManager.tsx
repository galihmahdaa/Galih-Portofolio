  import { useState } from "react";
  import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
  import { supabase } from "@/integrations/supabase/client";
  import { Card } from "@/components/ui/card";
  import { Input } from "@/components/ui/input";
  import { Label } from "@/components/ui/label";
  import { Textarea } from "@/components/ui/textarea";
  import { Button } from "@/components/ui/button";
  import { useToast } from "@/hooks/use-toast";
  import { Plus, Trash2, Save, X } from "lucide-react";

  interface Project {
    id?: string;
    title: string;
    description: string;
    image_url: string;
    project_url: string;
    github_url: string;
    technologies: string[];
    featured: boolean;
    sort_order: number;
  }

  const ProjectsManager = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const emptyForm: Project = {
      title: "",
      description: "",
      image_url: "",
      project_url: "",
      github_url: "",
      technologies: [],
      featured: false,
      sort_order: 0,
    };

    const [formData, setFormData] = useState<Project>(emptyForm);
    const [techInput, setTechInput] = useState("");

    const { data: projects, isLoading } = useQuery({
      queryKey: ['projects'],
      queryFn: async () => {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true });
        
        if (error) throw error;
        return data;
      },
    });

    const addProject = useMutation({
      mutationFn: async (data: Project) => {
        const { error } = await supabase.from('projects').insert([data]);
        if (error) throw error;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['projects'] });
        toast({ title: "Success", description: "Project added successfully" });
        setIsAdding(false);
        setFormData(emptyForm);
        setTechInput("");
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to add project", variant: "destructive" });
      },
    });

    const updateProject = useMutation({
      mutationFn: async (data: Project) => {
        const { error } = await supabase
          .from('projects')
          .update(data)
          .eq('id', data.id);
        if (error) throw error;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['projects'] });
        toast({ title: "Success", description: "Project updated successfully" });
        setEditingId(null);
        setFormData(emptyForm);
        setTechInput("");
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to update project", variant: "destructive" });
      },
    });

    const deleteProject = useMutation({
      mutationFn: async (id: string) => {
        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (error) throw error;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['projects'] });
        toast({ title: "Success", description: "Project deleted successfully" });
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to delete project", variant: "destructive" });
      },
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingId) {
        updateProject.mutate({ ...formData, id: editingId });
      } else {
        addProject.mutate(formData);
      }
    };

    const startEdit = (project: any) => {
      setEditingId(project.id);
      setFormData(project);
      setTechInput(project.technologies?.join(", ") || "");
      setIsAdding(false);
    };

    const cancelEdit = () => {
      setEditingId(null);
      setIsAdding(false);
      setFormData(emptyForm);
      setTechInput("");
    };

    const handleTechChange = (value: string) => {
      setTechInput(value);
      const techs = value.split(",").map(t => t.trim()).filter(t => t);
      setFormData({ ...formData, technologies: techs });
    };

    if (isLoading) return <div>Loading...</div>;

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Projects</h2>
          <Button onClick={() => { setIsAdding(true); setEditingId(null); }}>
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </Button>
        </div>

        {(isAdding || editingId) && (
          <Card className="p-6 glass-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label>Title *</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div>
                  <Label>Project URL</Label>
                  <Input
                    value={formData.project_url}
                    onChange={(e) => setFormData({ ...formData, project_url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <Label>GitHub URL</Label>
                  <Input
                    value={formData.github_url}
                    onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                    placeholder="https://github.com/..."
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Image URL</Label>
                  <Input
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Technologies (comma-separated)</Label>
                  <Input
                    value={techInput}
                    onChange={(e) => handleTechChange(e.target.value)}
                    placeholder="React, TypeScript, Tailwind CSS"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Update" : "Add"}
                </Button>
                <Button type="button" variant="outline" onClick={cancelEdit}>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects?.map((project) => (
            <Card key={project.id} className="overflow-hidden glass-card">
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-32 object-cover"
                />
              )}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-primary">{project.title}</h3>
                  <div className="flex gap-1">
                    <Button variant="outline" size="sm" onClick={() => startEdit(project)}>
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteProject.mutate(project.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                {project.description && (
                  <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  export default ProjectsManager;
