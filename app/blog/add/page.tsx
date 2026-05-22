"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Form from "@/components/Form";

export default function AddBlogPage() {
  const router = useRouter();
  const handleSubmit = async (formData: FormData) => {
    try {
      const response = await fetch("/api/blog", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        const error = errorText ? safeParseError(errorText) : null;
        throw new Error(error?.message || "Could not add post");
      }

      router.replace("/");
    } catch (error) {
      console.error("Error adding blog:", error);
    }
  };

  return (
    <section className="mx-auto w-full max-w-3xl py-[50px] px-4 sm:px-6">
      <h1 className="text-2xl font-bold mb-8">Add post</h1>
      <Form
        initialValues={{ title: "", description: "", category: "" }}
        onSubmit={handleSubmit}
        submitButtonLabel="Add Post"
      />
    </section>
  );
}

const safeParseError = (text: string): { message?: string } | null => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};
