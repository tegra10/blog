"use client";
import React from "react";
import Form from "@/components/Form";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BlogPostInterface } from "@/types/types";

export default function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const router = useRouter();
  const [post, setPost] = useState<BlogPostInterface | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/blog/${id}`);
        if (!response.ok) {
          throw new Error("An error occured ");
        }
        const data = await response.json();
        setPost(data.post);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (formData: FormData) => {
    try {
      const response = await fetch(`/api/blog/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        const error = errorText ? safeParseError(errorText) : null;
        throw new Error(error?.message || "Could not update post");
      }

      router.replace(`/blog/${id}`);
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!post) {
    return <div>Post not found</div>;
  }
  return (
    <section className="mx-auto w-full max-w-3xl py-[50px] px-4 sm:px-6">
      <h1 className="text-2xl font-bold mb-8">update post</h1>
      <Form
        initialValues={{
          title: post.title,
          description: post.description,
          category: post.category,
        }}
        onSubmit={handleSubmit}
        submitButtonLabel="Update Post"
        imagePreviewUrl={post.imageURL ?? undefined}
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
