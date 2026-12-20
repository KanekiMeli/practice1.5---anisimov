export interface Product {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export const products: Product[] = [
  {
    id: 1,
    image: "/images/plate-deep.jpg",
    title: "тарелка глубокая",
    description: "тарелка диаметром 30\u00A0см с высокими бортиками",
    price: 2500,
  },
  {
    id: 2,
    image: "/images/mug.jpg",
    title: "кружка",
    description: "кружка объемом 350\u00A0мл для самого вкусного кофе",
    price: 2000,
  },
  {
    id: 3,
    image: "/images/vase.jpg",
    title: "ваза",
    description: "ваза объемом 2\u00A0литра для ваших ярких букетов",
    price: 4000,
  },
  {
    id: 4,
    image: "/images/plate-flower.jpg",
    title: "тарелка объемная",
    description: "тарелка-блюдце диаметром 20\u00A0см под разные вкусности",
    price: 3500,
  },
];
