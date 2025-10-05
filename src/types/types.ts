type Character = {
id: number;
name: string;
status: string;
species: string;
type: string;
gender: string;
image: string;
episode: string[]; // urls
origin: { name: string; url: string };
location: { name: string; url: string };
};


type CharactersResponse = {
info: { count: number; pages: number; next: string | null; prev: string | null };
results: Character[];
};


type Episode = {
id: number;
name: string;
air_date: string;
episode: string;
characters: string[]; // urls
};

export type{
    Character,
    CharactersResponse,
    Episode
}