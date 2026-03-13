"use client"

import { createReview, updateReview } from "@/actions/reviews"
import { Star } from "lucide-react"
import { useState } from "react"
import { ReviewWithUser } from "@/types"
import { Book } from "@/generated/prisma/client"

type Props = {
  book: Book
  userReview?: ReviewWithUser | null
}

export default function ReviewForm({ book, userReview }: Props) {

  const [rating, setRating] = useState(userReview?.rating ?? 5)

  const action = userReview ? updateReview : createReview

  return (

    <form
      action={action}
      className="border rounded-xl p-5 bg-white shadow-sm space-y-4"
    >

      <input type="hidden" name="bookId" value={book.id} />
      <input type="hidden" name="rating" value={rating} />
      <input type="hidden" name="slug" value={book.slug} />

      {userReview && (
        <input
          type="hidden"
          name="reviewId"
          value={userReview.id}
        />
      )}

      <h3 className="font-semibold text-lg">

        {userReview ? "Cập nhật đánh giá" : "Viết đánh giá"}

      </h3>

      {/* Rating */}
      <div className="flex gap-1">

        {Array.from({ length: 5 }).map((_, i) => (

          <button
            type="button"
            key={i}
            onClick={() => setRating(i + 1)}
          >

            <Star
              size={24}
              className={
                i < rating
                  ? "fill-yellow-500 text-yellow-500"
                  : "text-gray-300"
              }
            />

          </button>

        ))}

      </div>

      {/* Comment */}
      <textarea
        name="comment"
        defaultValue={userReview?.comment ?? ""}
        placeholder="Chia sẻ cảm nhận của bạn..."
        className="
        w-full
        border
        rounded-lg
        p-3
        text-sm
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
      "
      />

      <button
        className="
        bg-blue-600
        text-white
        px-4
        py-2
        rounded-lg
        hover:bg-blue-700
      "
      >
        {userReview ? "Cập nhật" : "Gửi đánh giá"}
      </button>

    </form>
  )
}