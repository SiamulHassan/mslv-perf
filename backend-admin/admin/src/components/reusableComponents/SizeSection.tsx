"use client";

import { useEffect, useState } from "react";

const sizes = ["S", "M", "L", "XL", "XXL"] as const;
type SizeChartType = {
  [key: string]: {
    chest: number;
    length: number;
    sleeve: number;
  };
};

type Props = {
  productForm: {
    sizeChart?: SizeChartType;
  };
  setProductForm: React.Dispatch<React.SetStateAction<any>>;
};

export default function SizeSection({ productForm, setProductForm }: Props) {
  const [chart, setChart] = useState<
    Record<string, { chest?: string; length?: string; sleeve?: string }>
  >({});

  // ✅ initialize chart from productForm
  useEffect(() => {
    const initial: Record<
      string,
      { chest?: string; length?: string; sleeve?: string }
    > = {};
    sizes.forEach((s) => {
      initial[s] = {
        chest: productForm.sizeChart?.[s]?.chest?.toString() ?? "",
        length: productForm.sizeChart?.[s]?.length?.toString() ?? "",
        sleeve: productForm.sizeChart?.[s]?.sleeve?.toString() ?? "",
      };
    });
    setChart(initial);
  }, [productForm]);

  // ✅ update local + productForm immediately
  const handleChange = (size: string, field: string, value: string) => {
    // update local state (strings for typing)
    setChart((prev) => ({
      ...prev,
      [size]: {
        ...prev[size],
        [field]: value,
      },
    }));

    // update productForm state (numbers or 0)
    setProductForm((prev: any) => {
      const prevSizeChart = prev.sizeChart || {};
      const current = prevSizeChart[size] || { chest: 0, length: 0, sleeve: 0 };

      return {
        ...prev,
        sizeChart: {
          ...prevSizeChart,
          [size]: {
            ...current,
            [field]: value === "" ? 0 : Number(value),
          },
        },
      };
    });
  };

  return (
    <div className="overflow-x-auto rounded-lg">
      <table className="w-full border-collapse border-2 border-commonBorderColor text-sm text-center">
        <thead>
          <tr className="bg-gray-100 text-base font-medium text-primaryTextColor text-left">
            <td className="p-2" colSpan={4} style={{ border: "none" }}>
              All are sizes in CM
            </td>
          </tr>
          <tr>
            <th className="border-2 border-commonBorderColor p-2 text-primaryTextColor">Size</th>
            <th className="border-2 border-commonBorderColor p-2 text-primaryTextColor">Chest</th>
            <th className="border-2 border-commonBorderColor p-2 text-primaryTextColor">Length</th>
            <th className="border-2 border-commonBorderColor p-2 text-primaryTextColor">Sleeve</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map((size) => {
            const data = chart[size] || {};
            return (
              <tr key={size}>
                <td className="border border-commonBorderColor p-2 text-primaryTextColor">
                  {size}
                </td>
                <td className="border border-commonBorderColor p-2">
                  <input
                    type="number"
                    className="w-20 border p-1 rounded text-center border-none outline-none"
                    value={data.chest ?? ""}
                    placeholder="-"
                    onChange={(e) => handleChange(size, "chest", e.target.value)}
                  />
                </td>
                <td className="border border-commonBorderColor p-2">
                  <input
                    type="number"
                    className="w-20 border p-1 rounded text-center border-none outline-none"
                    value={data.length ?? ""}
                    placeholder="-"
                    onChange={(e) => handleChange(size, "length", e.target.value)}
                  />
                </td>
                <td className="border border-commonBorderColor p-2">
                  <input
                    type="number"
                    className="w-20 border p-1 rounded text-center border-none outline-none"
                    value={data.sleeve ?? ""}
                    placeholder="-"
                    onChange={(e) => handleChange(size, "sleeve", e.target.value)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
