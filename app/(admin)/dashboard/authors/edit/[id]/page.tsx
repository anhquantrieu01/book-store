import { prisma } from "@/lib/prisma";
import { updateAuthor } from "../../actions";

export default async function EditAuthorPage({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params;

  const author = await prisma.author.findUnique({
    where: { id },
  });

  if (!author) return "Author not found";

  return (
    <div className="p-10 max-w-lg">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Edit Author
      </h1>

      <form action={updateAuthor} className="flex flex-col gap-4">

        <input type="hidden" name="id" value={author.id} />

        <input
          name="name"
          defaultValue={author.name}
          className="border p-2 rounded"
        />

        <textarea
          name="bio"
          defaultValue={author.bio || ""}
          className="border p-2 rounded"
        />

        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Update Author
        </button>

      </form>

    </div>
  );
}