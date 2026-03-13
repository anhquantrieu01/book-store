"use client";

import { useEffect, useState } from "react";
import { addAddress, updateAddress } from "@/actions/address";
import { useRouter } from "next/navigation";
import { Address } from "@/generated/prisma/client";

type Province = {
  code: number;
  name: string;
};

type District = {
  code: number;
  name: string;
};

type Ward = {
  code: number;
  name: string;
};

type Props = {
  address?: Address;
};

export default function AddressForm({ address }: Props) {
  const router = useRouter();

  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);

  // load provinces
  useEffect(() => {
    fetch("https://provinces.open-api.vn/api/p/")
      .then((res) => res.json())
      .then((data: Province[]) => setProvinces(data));
  }, []);

  // load districts + wards when edit
  useEffect(() => {
    if (!address || provinces.length === 0) return;

    async function loadAddressData() {
      const province = provinces.find(
        (p) => p.name === address?.province
      );

      if (!province) return;

      const districtRes = await fetch(
        `https://provinces.open-api.vn/api/p/${province.code}?depth=2`
      );

      const provinceDetail = await districtRes.json();

      setDistricts(provinceDetail.districts);

      const district = provinceDetail.districts.find(
        (d: District) => d.name === address?.district
      );

      if (!district) return;

      const wardRes = await fetch(
        `https://provinces.open-api.vn/api/d/${district.code}?depth=2`
      );

      const districtDetail = await wardRes.json();

      setWards(districtDetail.wards);
    }

    loadAddressData();
  }, [address, provinces]);

  async function handleProvince(code: string) {
    setDistricts([]);
    setWards([]);

    const res = await fetch(
      `https://provinces.open-api.vn/api/p/${code}?depth=2`
    );

    const data = await res.json();

    setDistricts(data.districts);
  }

  async function handleDistrict(code: string) {
    setWards([]);

    const res = await fetch(
      `https://provinces.open-api.vn/api/d/${code}?depth=2`
    );

    const data = await res.json();

    setWards(data.wards);
  }

  async function action(formData: FormData) {
    if (address) {
      await updateAddress(address.id, formData);
    } else {
      await addAddress(formData);
    }

    router.refresh();
  }

  return (
    <form action={action} className="border rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-semibold text-blue-600">
        {address ? "Cập nhật địa chỉ" : "Địa chỉ giao hàng"}
      </h2>

      <input
        name="fullName"
        defaultValue={address?.fullName}
        placeholder="Họ và tên"
        required
        className="w-full border p-2 rounded"
      />

      <input
        name="phone"
        defaultValue={address?.phone}
        placeholder="Số điện thoại"
        required
        className="w-full border p-2 rounded"
      />

      {/* Province */}
      <select
        name="province"
        defaultValue={address?.province}
        required
        onChange={(e) => {
          const code = (e.target.selectedOptions[0] as HTMLOptionElement)
            .dataset.code;
          if (code) handleProvince(code);
        }}
        className="w-full border p-2 rounded"
      >
        <option value="">Tỉnh/Thành phố</option>

        {provinces.map((p) => (
          <option key={p.code} value={p.name} data-code={p.code}>
            {p.name}
          </option>
        ))}
      </select>

      {/* District */}
      <select
        name="district"
        defaultValue={address?.district}
        required
        disabled={!districts.length}
        onChange={(e) => {
          const code = (e.target.selectedOptions[0] as HTMLOptionElement)
            .dataset.code;
          if (code) handleDistrict(code);
        }}
        className="w-full border p-2 rounded"
      >
        <option value="">Quận/Huyện</option>

        {districts.map((d) => (
          <option key={d.code} value={d.name} data-code={d.code}>
            {d.name}
          </option>
        ))}
      </select>

      {/* Ward */}
      <select
        name="ward"
        defaultValue={address?.ward}
        required
        disabled={!wards.length}
        className="w-full border p-2 rounded"
      >
        <option value="">Phường/Xã</option>

        {wards.map((w) => (
          <option key={w.code} value={w.name}>
            {w.name}
          </option>
        ))}
      </select>

      <input
        name="detail"
        defaultValue={address?.detail}
        placeholder="Địa chỉ chi tiết"
        required
        className="w-full border p-2 rounded"
      />

      <button className="bg-blue-600 text-white py-2 rounded w-full hover:bg-blue-700">
        {address ? "Cập nhật" : "Lưu địa chỉ"}
      </button>
    </form>
  );
}