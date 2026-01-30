export type Movie = {
  poster: string;
  name: string;
};


export const movies: Movie[] = [
  { poster: "/images/882a65792d98aac6877a1c907cb7f580.jpg", name: "Airplane" },
  { poster: "/images/055e6985aea1e4ea9ee0f99d31758302.jpg", name: "Family man" },
  { poster: "/images/23c2dea56348e4a16d771140acbb180d.jpg", name: "LaboratoryT" },
  { poster: "/images/265273b1dd2e1d8dc5ae43ffbc5a1da2.jpg", name: "LaboratoryF" },
  { poster: "/images/8e490438b825df44c6da3766697ea606.jpg", name: "LaboratoryS" },
  { poster: "/images/23c2dea56348e4a16d771140acbb180d.jpg", name: "Family manD" },
  { poster: "/images/882a65792d98aac6877a1c907cb7f580.jpg", name: "Airplane" },
  { poster: "/images/055e6985aea1e4ea9ee0f99d31758302.jpg", name: "Family man" },
  { poster: "/images/23c2dea56348e4a16d771140acbb180d.jpg", name: "LaboratoryT" },
  { poster: "/images/265273b1dd2e1d8dc5ae43ffbc5a1da2.jpg", name: "LaboratoryF" },
  { poster: "/images/8e490438b825df44c6da3766697ea606.jpg", name: "LaboratoryS" },
  { poster: "/images/23c2dea56348e4a16d771140acbb180d.jpg", name: "Family manD" },
];
const shuffleArray = (array: Movie[]): Movie[] => {
  return array.sort(() => Math.random() - 0.5);
};

export const randomMoviesSet1 = shuffleArray(movies)
  .concat(shuffleArray(movies))
  .concat(shuffleArray(movies));

export const randomMoviesSet2 = shuffleArray(movies)
  .concat(shuffleArray(movies))
  .concat(shuffleArray(movies))
  .sort(() => Math.random() - 0.5);
  export const randomMoviesSet3 = shuffleArray(movies)
  .concat(shuffleArray(movies))
  .concat(shuffleArray(movies))
  .sort(() => Math.random() - 0.5).reverse();
