import { supabase } from "../lib/supabaseClient";

export const createNote = async (payload) => {
  const { data, error } = await supabase
    .from("notes")
    .insert({
      title: payload.title,
      content: payload.content,
      image_url: payload.imageUrl,
      user_id: payload.userId
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const getNotesByUser = async (userId) => {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const searchNotes = async (userId, keyword) => {
  const searchTerm = keyword.trim();

  if (!searchTerm) {
    return getNotesByUser(userId);
  }

  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("user_id", userId)
    .or(`title.ilike.%${searchTerm}%,content.ilike.%${searchTerm}%`)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
