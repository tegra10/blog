import React from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import { FormPropsInterface } from "@/types/types";

export default function Form({
  initialValues,
  onSubmit,
  submitButtonLabel,
  imagePreviewUrl,
}: FormPropsInterface) {
  const [formData, setFormData] = useState({
    title: initialValues.title,
    description: initialValues.description,
    category: initialValues.category,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [imagePreview, setImagePreview] = useState<string | null>(
    imagePreviewUrl || null,
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    setImageFile(file);

    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData();
    form.append("title", formData.title);
    form.append("description", formData.description);
    form.append("category", formData.category);
    if (imageFile) {
      form.append("image", imageFile);
    }
    await onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <Input
        name="title"
        placeholder="Title"
        type="text"
        className="rounded-md px-4 w-full py-2 my-2"
        value={formData.title}
        onChange={handleChange}
      />
      <Textarea
        name="description"
        placeholder="Description"
        className="rounded-md px-4 w-full py-2 my-2"
        value={formData.description}
        onChange={handleChange}
      />
      <Input
        name="category"
        placeholder="Category"
        type="text"
        className="rounded-md px-4 w-full py-2 my-2"
        value={formData.category}
        onChange={handleChange}
      />

      <div className="my-4">
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
          className="rounded-md px-4 w-full py-2 my-2"
        />
        {imagePreview && (
          <div className="relative my-2 aspect-[16/9] w-full max-w-sm overflow-hidden rounded-md border">
            <Image
              src={imagePreview}
              alt="Preview"
              fill
              sizes="(min-width: 640px) 384px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      <Button type="submit" className="bg-blue-500 hover:bg-blue-400">
        {submitButtonLabel}
      </Button>
    </form>
  );
}
