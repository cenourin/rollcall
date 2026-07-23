import type { Character } from '../types/character'
import { supabase } from './supabaseClient'

export async function saveCharacter(character: Character): Promise<string> {
  const { data, error } = await supabase
    .from('characters')
    .insert({ data: character })
    .select('id')
    .single()

  if (error) throw error
  return data.id as string
}

export async function loadCharacter(id: string): Promise<Character | null> {
  const { data, error } = await supabase.from('characters').select('data').eq('id', id).maybeSingle()

  if (error) throw error
  return (data?.data as Character | undefined) ?? null
}

export async function updateCharacter(id: string, character: Character): Promise<void> {
  const { error } = await supabase.from('characters').update({ data: character }).eq('id', id)

  if (error) throw error
}
