const BASE_ID = import.meta.env.VITE_BASE_ID;
const TABLE_NAME = import.meta.env.VITE_TABLE_NAME;
const API_KEY = import.meta.env.VITE_PAT;

const BASE_URL = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}`;

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

export const addToJournal = async (pokemonData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify({
      fields: {
        Name: pokemonData.name,
        Nickname: pokemonData.nickname,
        Notes: pokemonData.notes,
        Sprite: pokemonData.sprite,
        Type: pokemonData.Type,  
        PokeID: pokemonData.PokeID 
      }
    }),
  });
  if (!response.ok) throw new Error('Failed to save to Journal');
  return await response.json();
};

export const fetchJournal = async () => {
  const response = await fetch(BASE_URL, { headers });
  if (!response.ok) throw new Error('Failed to fetch journal');
  const data = await response.json();
  return data.records; 
};

export const updateNickname = async (recordId, newNickname) => {
  const response = await fetch(`${BASE_URL}/${recordId}`, {
    method: 'PATCH',
    headers: headers,
    body: JSON.stringify({
      fields: { Nickname: newNickname }
    }),
  });
  if (!response.ok) throw new Error('Failed to update nickname');
  return await response.json();
};

export const deleteEntry = async (recordId) => {
  const response = await fetch(`${BASE_URL}/${recordId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${API_KEY}` },
  });
  if (!response.ok) throw new Error('Failed to delete entry');
  return await response.json();
};