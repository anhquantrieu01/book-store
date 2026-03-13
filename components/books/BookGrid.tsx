import BookCard from "./BookCard";
import { BookCard as BookCardType } from "@/types";

export default function BookGrid({
  books,
}: {
  books: BookCardType[];
}) {
  return (
    <div className="grid gap-6 justify-center grid-cols-[repeat(auto-fill,200px)]">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}