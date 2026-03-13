import { deleteReview } from "@/actions/reviews"
import { ReviewWithUser } from "@/types"
import { Star, Trash2 } from "lucide-react"
import Image from "next/image"

export default async function ReviewList({
    reviews,
    userId,
    slug
}: {
    reviews: ReviewWithUser[],
    userId: string | undefined
    slug: string
}) {


    if (!reviews.length) {
        return (
            <p className="text-gray-500 mt-6">
                Chưa có review nào cho cuốn sách này.
            </p>
        )
    }

    return (
        <div className="space-y-6 mt-6">

            {reviews.map((review) => (

                <div
                    key={review.id}
                    className="
                    border rounded-xl p-5
                    bg-white
                    shadow-sm
                    hover:shadow-md
                    transition
                    "
                >

                    {/* Header */}
                    <div className="flex items-start justify-between">

                        <div className="flex items-center gap-3">

                            <Image
                                src={review.user.image ?? "/avatar.png"}
                                alt={review.user.name ?? ""}
                                width={40}
                                height={40}
                                className="rounded-full"
                            />

                            <div>

                                <p className="font-semibold text-gray-800">
                                    {review.user.name}
                                </p>

                                <p className="text-xs text-gray-400">
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </p>

                            </div>

                        </div>

                        {/* rating */}
                        <div className="flex text-yellow-500">

                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    size={18}
                                    className={
                                        i < review.rating
                                            ? "fill-yellow-500 text-yellow-500"
                                            : "text-gray-300"
                                    }
                                />
                            ))}

                        </div>

                    </div>

                    {/* Comment */}
                    {review.comment && (
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            {review.comment}
                        </p>
                    )}

                    {/* Actions */}
                    {review.userId === userId && (

                        <div className="flex justify-end mt-4">

                            <form action={deleteReview}>

                                <input type="hidden" name="id" value={review.id} />
                                <input type="hidden" name="bookId" value={review.bookId} />
                                <input type="hidden" name="slug" value={slug} />

                                <button
                                    className="
                                        flex items-center gap-1
                                        text-red-500
                                        text-sm
                                        hover:text-red-600
                                    "
                                >
                                    <Trash2 size={16} />
                                    Xóa
                                </button>

                            </form>

                        </div>

                    )}

                </div>

            ))}

        </div>
    )
}