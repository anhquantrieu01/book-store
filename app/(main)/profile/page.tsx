import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import ProfileForm from "@/components/ProfileForm";

export default async function ProfilePage() {

  const session = await auth();

  if (!session?.user?.id) {
    return <div>Please login</div>;
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
  });

  if (!user) return null;

  return (
    <div className="">

      <h1 className="text-2xl font-semibold mb-6 text-blue-600">
        Trang cá nhân
      </h1>

      <ProfileForm user={user} />

    </div>
  );
}