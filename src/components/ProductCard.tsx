type Props = { name: string; price: string; image: string; };

export default function ProductCard({ name, price, image }: Props) {
  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl p-4 text-center border border-orange-500">
      <img src={image} alt={name} className="mx-auto h-48 object-contain" />
      <h3 className="mt-4 text-xl font-semibold text-orange-400">{name}</h3>
      <p className="text-gray-300">{price}</p>
    </div>
  );
}