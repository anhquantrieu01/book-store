import { createAuthor } from "../actions";

export default function CreateAuthorPage() {
  return (
    <div className="p-10 max-w-lg">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Create Author
      </h1>

      <form action={createAuthor} className="flex flex-col gap-4">

        <input
          name="name"
          placeholder="Author name"
          className="border p-2 rounded"
        />

        <textarea
          name="bio"
          placeholder="Author bio"
          className="border p-2 rounded"
        />

        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Create Author
        </button>

      </form>

    </div>
  );
}