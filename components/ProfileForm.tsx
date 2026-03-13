"use client";

import { updateProfile } from "@/actions/user";
import { User } from "@/generated/prisma/client";
import Image from "next/image";
import { useTransition } from "react";

type Props = {
  user: User;
};

export default function ProfileForm({ user }: Props) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await updateProfile(formData);
      alert("Profile updated");
    });
  }

  return (
    <form
      action={handleSubmit}
      className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 md:p-8 space-y-6 max-w-xl"
    >
      {/* Avatar */}

      <div className="flex items-center gap-4">

        {user.image ? (
          <Image
            src={user.image}
            alt={user.name ?? "avatar"}
            width={80}
            height={80}
            className="w-20 h-20 rounded-full object-cover border border-blue-100"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xl">
            {user.name?.charAt(0) ?? "U"}
          </div>
        )}

        <div>
          <p className="font-semibold text-gray-900">
            {user.name ?? "User"}
          </p>

          <p className="text-sm text-gray-500">
            {user.email}
          </p>
        </div>

      </div>

      {/* Name */}

      <div className="space-y-1">

        <label className="text-sm font-medium text-gray-600">
          Tên
        </label>

        <input
          name="name"
          defaultValue={user.name ?? ""}
          className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />

      </div>

      {/* Email */}

      <div className="space-y-1">

        <label className="text-sm font-medium text-gray-600">
          Email
        </label>

        <input
          value={user.email ?? ""}
          disabled
          className="w-full border border-gray-200 rounded-lg p-3 bg-gray-50 text-gray-500"
        />

      </div>

      

      {/* Button */}

      <button
        disabled={pending}
        className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-medium disabled:opacity-60"
      >
        {pending ? "Đang cập nhật..." : "Cập nhật"}
      </button>

    </form>
  );
}