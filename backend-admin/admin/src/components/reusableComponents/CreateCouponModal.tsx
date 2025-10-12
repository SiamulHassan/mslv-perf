'use client';

import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import ReuseableInput from './ReuseableInput';
import { useGetAllQuery, usePostMutation, useUpdateByIdMutation } from '@/app/store/services/commonApi';

interface CreateCouponModalProps {
	onClose: () => void;
	editData?: any
}

export default function CreateCouponModal({ onClose, editData }: CreateCouponModalProps) {
	console.log("editData", editData);

	const [updateCoupn] = useUpdateByIdMutation();
	const [createCoupon] = usePostMutation();
	const { data: categoryData } = useGetAllQuery({ path: 'categories' });

	const parentCategories = categoryData?.doc?.filter((cat: any) => !cat.parent);

	const [formData, setFormData] = useState({
		name: "",
		description: "",
		code: "",
		discountType: "percentage",
		discountValue: "",
		// maxAmount: "",
		minOrderValue: "",
		validFrom: "",
		validTill: "",
		maxUse: "",
		isActive: "",
		categoryId: "",
		userId: null,
	});

	useEffect(() => {
		if (editData) {
			// Editing coupon → prefill form
			setFormData({
				...formData, // ❌ don’t keep this, it merges old data
				...editData,
				validFrom: editData.validFrom ? editData.validFrom.split("T")[0] : "",
				validTill: editData.validTill ? editData.validTill.split("T")[0] : "",
				isActive: editData.isActive ? "true" : "false",
			});
		} else {
			// Creating new coupon → reset form
			setFormData({
				name: "",
				description: "",
				code: "",
				discountType: "percentage",
				discountValue: "",
				// maxAmount: "",
				minOrderValue: "",
				validFrom: "",
				validTill: "",
				maxUse: "",
				isActive: "",
				categoryId: "",
				userId: null,
			});
		}
	}, [editData]);


	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSave = async () => {
		try {
			if (editData) {
				// ✅ Update existing coupon
				const res = await updateCoupn({ path: 'coupons', id: editData.id, body: formData }).unwrap();
				console.log("update res", res);
			} else {
				// ✅ Create new coupon
				await createCoupon({ path: 'coupons', body: formData }).unwrap();
			}
			onClose();
		} catch (err) {
			console.error("Save error:", err);
		}
	};

	console.log("formdata", formData);

	return (
		<div
			className="fixed inset-0 z-[60] bg-insetBgColor flex justify-center items-center"
			role="dialog"
			aria-modal="true"
		>
			<div className="relative z-10 flex items-start justify-center p-4 overflow-y-auto">
				<div className="w-full lg:w-[800px] max-w-4xl bg-box rounded-2xl shadow-xl p-4 md:p-6 my-auto">
					{/* Header */}
					<div className="flex justify-between items-center mb-6">
						<h2 className="text-xl font-semibold text-primaryTextColor">
							{editData ? "Edit Coupon" : "Create Coupon"}
						</h2>
						<button
							onClick={onClose}
							className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 cursor-pointer"
						>
							<X size={22} />
						</button>
					</div>

					{/* Form */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-commonBorderColor p-6 rounded-xl shadow-inner">
						{/* Left Side */}
						<div className="space-y-4">
							<ReuseableInput
								label="Coupon Name"
								name="name"
								placeholder="...Get 50% Off"
								value={formData.name}
								onChange={handleChange}
							/>

							<ReuseableInput
								label="Code"
								name="code"
								placeholder="Coupon Code"
								value={formData.code}
								onChange={handleChange}
							/>

							<ReuseableInput
								label="Min Order Value"
								name="minOrderValue"
								type="number"
								placeholder="Enter Amount"
								value={formData.minOrderValue}
								onChange={handleChange}
							/>

							{/* <ReuseableInput
								label="Max Discount Amount"
								name="maxAmount"
								type="number"
								placeholder="Enter Amount"
								value={formData.maxAmount}
								onChange={handleChange}
							/> */}

							<ReuseableInput
								label="Max Uses"
								name="maxUse"
								type="number"
								placeholder="Max Uses"
								value={formData.maxUse}
								onChange={handleChange}
							/>

							<ReuseableInput
								label="Status"
								as="select"
								name="isActive"
								value={formData.isActive}
								onChange={handleChange}
								options={[
									{ label: "Active", value: "true" },
									{ label: "Inactive", value: "false" },
								]}
							/>
						</div>

						{/* Right Side */}
						<div className="space-y-4">
							<ReuseableInput
								label="Category"
								name="categoryId"
								as="select"
								value={formData.categoryId}
								onChange={handleChange}
								options={parentCategories?.map((cat: any) => ({
									label: cat.name,
									value: cat.id,
								}))}
							/>

							{/* Discount Value with Type */}
							<div>
								<label className="block text-sm font-medium text-primaryTextColor mb-1">
									Discount
								</label>
								<div className="flex gap-2">
									<input
										type="number"
										name="discountValue"
										placeholder={
											formData.discountType === "fixed"
												? "Enter amount"
												: "Enter %"
										}
										value={formData.discountValue}
										onChange={handleChange}
										className="w-full px-4 py-2 rounded-lg border border-commonBorderColor text-primaryTextColor focus:outline-none focus:ring-2 focus:ring-black"
									/>
									<select
										name="discountType"
										value={formData.discountType}
										onChange={handleChange}
										className="px-2 rounded-lg border border-commonBorderColor text-primaryTextColor focus:outline-none focus:ring-2 focus:ring-black text-sm"
									>
										<option value="fixed">Fixed</option>
										<option value="percentage">Percentage</option>
									</select>
								</div>
							</div>

							<ReuseableInput
								label="Offer Start Date"
								name="validFrom"
								type="date"
								value={formData.validFrom}
								onChange={handleChange}
							/>

							<ReuseableInput
								label="Offer Expire Date"
								name="validTill"
								type="date"
								value={formData.validTill}
								onChange={handleChange}
							/>

							<div>
								<label className="block text-sm font-medium text-primaryTextColor mb-1">
									Description
								</label>
								<textarea
									name="description"
									value={formData.description}
									onChange={handleChange}
									className="w-full mt-1 px-4 py-2 rounded-lg border border-commonBorderColor text-primaryTextColor focus:outline-none focus:ring-2 focus:ring-black"
								/>
							</div>
						</div>
					</div>

					{/* Footer */}
					<div className="flex justify-end gap-3 mt-6">
						<button
							onClick={handleSave}
							className="px-6 py-2 rounded-full bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white cursor-pointer"
						>
							{editData ? "Update" : "Save"}
						</button>
						<button
							onClick={onClose}
							className="px-6 py-2 rounded-full bg-gray-200 text-primaryTextColor hover:bg-gray-300 cursor-pointer"
						>
							Cancel
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
