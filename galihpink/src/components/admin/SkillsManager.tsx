import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Save, X } from "lucide-react";
import { Slider } from "@/components/ui/slider";

interface Skill {
  id?: string;
  name: string;
  category: string;
  proficiency: number;
  icon: string;
  sort_order: number;
}

const SkillsManager = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const emptyForm: Skill = {
    name: "",
    category: "",
    proficiency: 50,
    icon: "",
    sort_order: 0,
  };

  const [formData, setFormData] = useState<Skill>(emptyForm);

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

  const addSkill = useMutation({
    mutationFn: async (data: Skill) => {
      const { error } = await supabase.from('skills').insert([data]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['skills'] });
      toast({ title: "Success", description: "Skill added successfully" });
      setIsAdding(false);
      setFormData(emptyForm);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add skill", variant: "destructive" });
    },
  });

  const updateSkill = useMutation({
    mutationFn: async (data: Skill) => {
      const { error } = await supabase
        .from('skills')
        .update(data)
        .eq('id', data.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['skills'] });
      toast({ title: "Success", description: "Skill updated successfully" });
      setEditingId(null);
      setFormData(emptyForm);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update skill", variant: "destructive" });
    },
  });

  const deleteSkill = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('skills').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['skills'] });
      toast({ title: "Success", description: "Skill deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete skill", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateSkill.mutate({ ...formData, id: editingId });
    } else {
      addSkill.mutate(formData);
    }
  };

  const startEdit = (skill: any) => {
    setEditingId(skill.id);
    setFormData(skill);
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
        <h2 className="text-2xl font-bold">Skills</h2>
        <Button onClick={() => { setIsAdding(true); setEditingId(null); }}>
          <Plus className="w-4 h-4 mr-2" />
          Add Skill
        </Button>
      </div>

      {(isAdding || editingId) && (
        <Card className="p-6 glass-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Skill Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Category *</Label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Frontend, Backend, Tools"
                  required
                />
              </div>
              <div>
                <Label>Icon (emoji)</Label>
                <Input
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="e.g., ⚛️, 🐍, 🎨"
                />
              </div>
              <div>
                <Label>Proficiency: {formData.proficiency}%</Label>
                <Slider
                  value={[formData.proficiency]}
                  onValueChange={(value) => setFormData({ ...formData, proficiency: value[0] })}
                  max={100}
                  step={5}
                  className="mt-2"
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills?.map((skill) => (
          <Card key={skill.id} className="p-4 glass-card">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                {skill.icon && <span className="text-2xl">{skill.icon}</span>}
                <div>
                  <h3 className="font-bold">{skill.name}</h3>
                  <p className="text-xs text-muted-foreground">{skill.category}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" onClick={() => startEdit(skill)}>
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteSkill.mutate(skill.id)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary rounded-full h-2"
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1 text-right">
              {skill.proficiency}%
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SkillsManager;
