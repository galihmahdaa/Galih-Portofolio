import { supabase } from "@/integrations/supabase/client";

export const login = async (username: string, password: string) => {
  const { data, error } = await supabase
    .from('admin_users')
    .select('*')
    .eq('username', username)
    .eq('password', password)
    .single();

  if (error || !data) {
    throw new Error('Invalid credentials');
  }

  // Store session in localStorage
  localStorage.setItem('isAdmin', 'true');
  localStorage.setItem('adminId', data.id);
  
  return data;
};

export const logout = () => {
  localStorage.removeItem('isAdmin');
  localStorage.removeItem('adminId');
};

export const isAuthenticated = () => {
  return localStorage.getItem('isAdmin') === 'true';
};
