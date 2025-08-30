export interface SearchableGrade {
  id: string;
  nameKey: string;
  imageUrl: string;
  descriptionKey: string;
  price: string;
  usesKeys: string[];
}

export const searchableGrades: SearchableGrade[] = [
  {
    id: 's2',
    nameKey: 's2_name',
    imageUrl: 'images/s2.jpg',
    descriptionKey: "s2_desc",
    price: "$3.50 - $4.00 USD",
    usesKeys: ["s2_use_1", "s2_use_2", "s2_use_3", "s2_use_4"],
  },
  {
    id: 'g',
    nameKey: 'g_name',
    imageUrl: 'images/g.jpg',
    descriptionKey: "g_desc",
    price: "$2.80 - $3.20 USD",
    usesKeys: ["g_use_1", "g_use_2", "g_use_3", "g_use_4"],
  },
  {
    id: 'jk',
    nameKey: 'jk_name',
    imageUrl: 'images/jk.svg',
    descriptionKey: "jk_desc",
    price: "$2.40 - $2.80 USD",
    usesKeys: ["jk_use_1", "jk_use_2", "jk_use_3", "jk_use_4"],
  },
  {
    id: 'm1',
    nameKey: 'm1_name',
    imageUrl: 'images/m1.jpg',
    descriptionKey: "m1_desc",
    price: "$1.80 - $2.10 USD",
    usesKeys: ["m1_use_1", "m1_use_2", "m1_use_3", "m1_use_4"],
  },
];