"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { useUser } from "@/components/providers";
import { createAdvertisement } from "@/api/billboards";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { storage } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { v4 as uuidv4 } from "uuid";
import { FiUploadCloud, FiLink2, FiX } from "react-icons/fi";

const advertisementSchema = yup.object().shape({
  brand: yup.string().required("Brand is required"),
  message: yup.string().required("Content is required"),
  catch_phrase: yup.string().required("Catch phrase is required"),
  call_to_action: yup.string().required("Call to action is required"),
  season: yup.string().required("Season is required"),
  category: yup.string().required("Category is required"),
  email_contact: yup.string().email("Must be a valid email").nullable().optional(),
  mobile_contact: yup.string().nullable().optional(),
  address: yup.string().nullable().optional(),
  website: yup.string().nullable().optional(),
  from_date: yup.string().required("Start date is required"),
  to_date: yup.string().required("End date is required"),
  image_url: yup.string().url("Must be a valid URL").nullable().optional(),
  side_ref_Id: yup.number().required("Side is required"),
  orientation: yup.string().required("Orientation is required"),
});

export type AddAdvertisementFormValues = yup.InferType<typeof advertisementSchema>;

interface SideOption {
  ref_id: number | string;
  orientation: string;
}

interface AddAdvertisementFormProps {
  billboardId: string;
  sides?: SideOption[];
  onSuccess?: () => void;
}

export default function AddAdvertisementForm({ billboardId, sides = [], onSuccess }: AddAdvertisementFormProps) {
  const { user } = useUser();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [imageMode, setImageMode] = useState<"upload" | "url" | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AddAdvertisementFormValues>({
    resolver: yupResolver(advertisementSchema),
  });

  const onSubmit = async (values: AddAdvertisementFormValues) => {
    if (!user) return;

    setSubmitting(true);
    setError("");

    let imageUrl = values.image_url || "";

    try {
      if (file) {
        const storageRef = ref(storage, `side_board/${file.name}-${uuidv4()}`);
        const snapshot = await uploadBytes(storageRef, file);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      if (!imageUrl) {
        setError("Please upload an image or provide an image URL.");
        setSubmitting(false);
        return;
      }

      // const payload = {
      //   billboard_id: billboardId,
      //   ...values,
      //   image_url: imageUrl,
      // };
      const payload = {
        id: billboardId,
        data: {
          ...values,
          image_url: imageUrl,
        }
      }

      await createAdvertisement(payload);
      if (onSuccess) {
        onSuccess();
      } else {
        router.push(`/dashboard/agency/boards/${billboardId}`);
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || "Failed to create advertisement");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSideChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (!value) return;
    const [ref, orientation] = value.split("|");
    setValue("side_ref_Id", Number(ref));
    setValue("orientation", orientation);
  };

  const handleSelectUpload = () => {
    setImageMode("upload");
  };

  const handleSelectUrl = () => {
    setImageMode("url");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    if (selected) {
      const localUrl = URL.createObjectURL(selected);
      setPreviewUrl(localUrl);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleClearImage = () => {
    setFile(null);
    setPreviewUrl(null);
    setValue("image_url", "");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          {sides.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Side / Orientation *
              </label>
              <select
                onChange={handleSideChange}
                className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${errors.side_ref_Id || errors.orientation ? "border-red-500 focus:ring-red-500" : ""
                  }`}
              >
                <option value="">Select side...</option>
                {sides.map((side) => (
                  <option
                    key={side.ref_id}
                    value={`${side.ref_id}|${side.orientation}`}
                  >
                    {side.ref_id} : {side.orientation}
                  </option>
                ))}
              </select>
              {(errors.side_ref_Id || errors.orientation) && (
                <p className="mt-1 text-sm text-red-600">
                  Side and orientation are required.
                </p>
              )}
            </div>
          )}

          <Input
            label="Brand *"
            placeholder="e.g Safaricom"
            {...register("brand")}
            error={errors.brand?.message}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
            <textarea
              {...register("message")}
              rows={3}
              placeholder="e.g Get ready for a world of opportunities"
              className={`flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${errors.message ? "border-red-500 focus:ring-red-500" : ""
                }`}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
            )}
          </div>

          <Input
            label="Catch phrase *"
            placeholder="e.g Go na Safaricom"
            {...register("catch_phrase")}
            error={errors.catch_phrase?.message}
          />

          <Input
            label="Call to action *"
            placeholder="e.g dial *544#0#"
            {...register("call_to_action")}
            error={errors.call_to_action?.message}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Season *</label>
              <select
                {...register("season")}
                className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${errors.season ? "border-red-500 focus:ring-red-500" : ""
                  }`}
              >
                <option value="">Select season</option>
                <option value="End of Year">End of Year</option>
                <option value="New Year">New Year</option>
                <option value="Easter">Easter</option>
                <option value="Valentine">Valentine</option>
                <option value="Eid">Eid</option>
                <option value="Christmas">Christmas</option>
                <option value="otherseason">Other</option>
              </select>
              {errors.season && (
                <p className="mt-1 text-sm text-red-600">{errors.season.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select
                {...register("category")}
                className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${errors.category ? "border-red-500 focus:ring-red-500" : ""
                  }`}
              >
                <option value="">Select category</option>
                <option value="education">Education</option>
                <option value="finance">Finance</option>
                <option value="agriculture">Agriculture</option>
                <option value="government">Government</option>
                <option value="technology">Technology</option>
                <option value="ecommerce">Ecommerce</option>
                <option value="Beauty&cosmetics">Beauty & cosmetics</option>
                <option value="business">Business</option>
                <option value="beverages">Beverages</option>
                <option value="othercategory">Other</option>
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>
          </div>

          <Input
            label="Email outreach"
            placeholder="e.g info@safaricom.co.ke"
            {...register("email_contact")}
            error={errors.email_contact?.message}
          />

          <Input
            label="Mobile outreach"
            placeholder="e.g 07##-###-###"
            {...register("mobile_contact")}
            error={errors.mobile_contact?.message}
          />

          <Input
            label="Address outreach"
            placeholder="e.g Nairobi, Kenya"
            {...register("address")}
            error={errors.address?.message}
          />

          <Input
            label="Website outreach"
            placeholder="e.g safaricom.co.ke"
            {...register("website")}
            error={errors.website?.message}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From date *</label>
              <input
                type="date"
                {...register("from_date")}
                className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${errors.from_date ? "border-red-500 focus:ring-red-500" : ""
                  }`}
              />
              {errors.from_date && (
                <p className="mt-1 text-sm text-red-600">{errors.from_date.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To date *</label>
              <input
                type="date"
                {...register("to_date")}
                className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${errors.to_date ? "border-red-500 focus:ring-red-500" : ""
                  }`}
              />
              {errors.to_date && (
                <p className="mt-1 text-sm text-red-600">{errors.to_date.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <p className="block text-sm font-medium text-gray-700">Advertisement image</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleSelectUpload}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm text-left hover:border-[#3874ff] hover:bg-blue-50 ${imageMode === "upload" ? "border-[#3874ff] bg-blue-50" : "border-gray-200 bg-white"
                  }`}
              >
                <FiUploadCloud className="h-5 w-5 text-[#3874ff]" />
                <div>
                  <div className="font-medium">Upload image</div>
                  <div className="text-xs text-gray-500">Select a file from your device</div>
                </div>
              </button>

              <button
                type="button"
                onClick={handleSelectUrl}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm text-left hover:border-[#3874ff] hover:bg-blue-50 ${imageMode === "url" ? "border-[#3874ff] bg-blue-50" : "border-gray-200 bg-white"
                  }`}
              >
                <FiLink2 className="h-5 w-5 text-[#3874ff]" />
                <div>
                  <div className="font-medium">Use image URL</div>
                  <div className="text-xs text-gray-500">Paste a public image link</div>
                </div>
              </button>
            </div>

            {imageMode === "upload" && (
              <div className="space-y-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-gray-900 file:mr-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:text-sm file:font-semibold hover:file:bg-gray-200"
                />
                {previewUrl && (
                  <div className="relative mt-2 inline-block">
                    <img
                      src={previewUrl}
                      alt="Selected preview"
                      className="h-32 w-48 rounded-md object-cover border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="absolute -top-2 -right-2 rounded-full bg-black/70 p-1 text-white hover:bg-black"
                    >
                      <FiX className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {imageMode === "url" && (
              <div className="space-y-2">
                <Input
                  label="Image URL"
                  placeholder="Paste uploaded image URL"
                  {...register("image_url")}
                  error={errors.image_url?.message}
                />
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <div className="flex justify-end pt-4 gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={submitting}
            className="text-gray-600 hover:text-gray-800"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={submitting}
            className="bg-[#3874ff] hover:bg-blue-600 text-white"
          >
            {submitting ? "Saving..." : "Save advertisement"}
          </Button>
        </div>
      </form>
    </div>
  );
}
