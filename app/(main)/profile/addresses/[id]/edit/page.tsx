import { prisma } from "@/lib/prisma";
import AddressForm from "@/components/AddressForm";

export default async function EditAddressPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
  const address = await prisma.address.findUnique({
    where: {
      id,
    },
  });

  if (!address) return null;

  return (
    <div className="max-w-xl">
        <AddressForm address={address} />
    </div>
  );
}