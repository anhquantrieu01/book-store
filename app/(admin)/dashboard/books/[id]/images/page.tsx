import { prisma } from "@/lib/prisma";
import { uploadBookImages, deleteBookImage } from "./actions";
import Link from "next/link";
import Image from "next/image";

export default async function BookImagesPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const book = await prisma.book.findUnique({
        where: { id },
        include: { images: true }
    })

    if (!book) return <div>Book not found</div>

    return (
        <div className="p-10">

            <div className="flex justify-between mb-6">

                <h1 className="text-3xl font-bold text-blue-700">
                    Manage Images
                </h1>

                <Link
                    href="/dashboard/books"
                    className="text-blue-600"
                >
                    Back
                </Link>

            </div>

            {/* Upload form */}

            <form
                action={uploadBookImages}
                className="bg-white p-6 rounded shadow mb-8 flex flex-col gap-4"
            >

                <input
                    type="hidden"
                    name="bookId"
                    value={book.id}
                />

                <input
                    type="file"
                    name="images"
                    multiple
                    className="border p-2 rounded"
                />

                <label className="flex items-center gap-2 text-sm">

                    <input
                        type="checkbox"
                        name="isCover"
                        value="true"
                        className="accent-blue-600"
                    />

                    Set as cover image

                </label>


                <button
                    className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Upload Images
                </button>

            </form>

            {/* Images grid */}

            <div className="grid grid-cols-5 gap-4">

                {book.images.map((img) => (

                    <div
                        key={img.id}
                        className="relative border rounded overflow-hidden"
                    >
                        {img.isCover && (
                            <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                                Cover
                            </span>
                        )}
                        <Image
                            src={img.url}
                            alt={img.alt || book.title}
                            width={300}
                            height={144}
                            className="w-full h-36 object-cover"
                        />

                        <form
                            action={deleteBookImage}
                            className="absolute top-2 right-2"
                        >

                            <input
                                type="hidden"
                                name="imageId"
                                value={img.id}
                            />

                            <button
                                className="bg-red-500 text-white px-2 rounded"
                            >
                                x
                            </button>

                        </form>

                    </div>

                ))}

            </div>

        </div>
    );
}