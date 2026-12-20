import Image from "next/image";

interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export default function ProductCard({
  image,
  title,
  description,
  price,
}: ProductCardProps) {
  return (
    <article className="flex w-full flex-col rounded-3xl bg-white p-5">
      <div className="aspect-square w-full overflow-hidden rounded-3xl bg-[#ECF0F1]">
        <Image
          src={image}
          alt={title}
          width={508}
          height={508}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-contain"
        />
      </div>
      <h2 className="mt-4 text-[22px] font-bold leading-[30px] text-slate-900">
        {title}
      </h2>
      <p className="mt-2 text-balance text-sm leading-5 text-gray-600">
        {description}
      </p>
      <p className="mt-1 text-sm leading-5 text-gray-600">{price} ₽</p>
      <button
        type="button"
        className="mt-4 w-fit rounded-full bg-sky-800 px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:bg-sky-900"
      >
        в корзину
      </button>
    </article>
  );
}
