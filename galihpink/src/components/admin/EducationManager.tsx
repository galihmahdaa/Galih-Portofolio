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

interface Education {
  id?: string;
  degree: string;
  institution: string;
  start_year: number;
  end_year: number | null;
  description: string;
  image_url: string;
  sort_order: number;
}

const EducationManager = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const emptyForm: Education = {
    degree: "",
    institution: "",
    start_year: new Date().getFullYear(),
    end_year: null,
    description: "",
    image_url: "",
    sort_order: 0,
  };

  const [formData, setFormData] = useState<Education>(emptyForm);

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

  const addEducation = useMutation({
    mutationFn: async (data: Education) => {
      const { error } = await supabase.from('education').insert([data]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['education'] });
      toast({ title: "Success", description: "Education added successfully" });
      setIsAdding(false);
      setFormData(emptyForm);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add education", variant: "destructive" });
    },
  });

  const updateEducation = useMutation({
    mutationFn: async (data: Education) => {
      const { error } = await supabase
        .from('education')
        .update(data)
        .eq('id', data.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['education'] });
      toast({ title: "Success", description: "Education updated successfully" });
      setEditingId(null);
      setFormData(emptyForm);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update education", variant: "destructive" });
    },
  });

  const deleteEducation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('education').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['education'] });
      toast({ title: "Success", description: "Education deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete education", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateEducation.mutate({ ...formData, id: editingId });
    } else {
      addEducation.mutate(formData);
    }
  };

  const startEdit = (edu: any) => {
    setEditingId(edu.id);
    setFormData(edu);
    setIsAdding(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData(emptyForm);
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Education Records</h2>
        <Button onClick={() => { setIsAdding(true); setEditingId(null); }}>
          <Plus className="w-4 h-4 mr-2" />
          Add Education
        </Button>
      </div>

      {(isAdding || editingId) && (
        <Card className="p-6 glass-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Degree *</Label>
                <Input
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Institution *</Label>
                <Input
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Start Year *</Label>
                <Input
                  type="number"
                  value={formData.start_year}
                  onChange={(e) => setFormData({ ...formData, start_year: parseInt(e.target.value) })}
                  required
                />
              </div>
              <div>
                <Label>End Year (optional)</Label>
                <Input
                  type="number"
                  value={formData.end_year || ""}
                  onChange={(e) => setFormData({ ...formData, end_year: e.target.value ? parseInt(e.target.value) : null })}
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
              <div className="md:col-span-2">
                <Label>Image URL</Label>
                <Input
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="https://..."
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

      <div className="grid gap-4">
        {education?.map((edu) => (
          <Card key={edu.id} className="p-4 glass-card">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-primary">{edu.degree}</h3>
                <p className="text-sm font-semibold">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">
                  {edu.start_year} - {edu.end_year || 'Present'}
                </p>
                {edu.description && <p className="text-sm mt-2">{edu.description}</p>}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => startEdit(edu)}>
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteEducation.mutate(edu.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EducationManager;
