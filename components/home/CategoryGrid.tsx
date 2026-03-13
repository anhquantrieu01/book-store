import Link from "next/link";

type Category = {
  id: string;
  name: string;
  slug: string;
};

export default function CategoryGrid({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

      {categories.map((cat) => (

        <Link
          key={cat.id}
          href={`/categories/${cat.slug}`}
          className="
          border
          rounded-lg
          p-6
          text-center
          hover:shadow-md
          hover:border-blue-500
          transition
        "
        >
          <p className="font-medium">{cat.name}</p>
        </Link>

      ))}

    </div>
  );
}