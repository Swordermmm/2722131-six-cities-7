export type Review = {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
  };
  rating: number;
  comment: string;
  date: string;
};

export const reviews: Review[] = [
  {
    id: 'r1',
    user: {
      name: 'Max',
      avatarUrl: 'img/avatar-max.jpg',
    },
    rating: 4,
    comment:
      'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam. The building is green and from 18th century.',
    date: '2019-04-24',
  },
  {
    id: 'r2',
    user: {
      name: 'Sophie',
      avatarUrl: 'img/avatar-sophie.jpg',
    },
    rating: 5,
    comment:
      'Amazing place! The view of the canal is breathtaking and the apartment is very clean and well-equipped.',
    date: '2023-08-15',
  },
  {
    id: 'r3',
    user: {
      name: 'Jean',
      avatarUrl: 'img/avatar-angelina.jpg',
    },
    rating: 3,
    comment: 'Nice location, but the street can be a bit noisy at night.',
    date: '2024-01-10',
  },
];