"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";
import { BlogPostInterface } from "@/types/types";
import BreadCrumbs from "@/components/ui/BreadCrumbs";

export default function PageSinglePost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const [post, setPost] = useState<BlogPostInterface | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/blog/${id}`);

        if (!response.ok) {
          throw new Error("Article non trouve");
        }

        const data = await response.json();
        setPost(data.post);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPost();
  }, [id]);

  return (
    <section className="mx-auto w-full max-w-3xl py-[50px] px-4 sm:px-6">
      <article>
        <div className="mb-8 flex justify-between items-start">
          <div>
            <BreadCrumbs />
            <h1 className="text-4xl font-bold mb-4">{post?.title}</h1>
            <div className="flex items-center gap-4 text-gray-600">
              <span>{post?.category}</span>
              <span>.</span>
              <time>
                {post?.createdAt &&
                  new Date(post.createdAt).toLocaleDateString()}
              </time>
            </div>
          </div>
          <Link href={`/blog/edit/${post?.id}`}>
            <Button className="bg-blue-500 hover:bg-blue-400">
              <Pencil className="w-4 h-4 mr-2" />
              Updated post
            </Button>
          </Link>
        </div>

        {post?.imageURL && (
          <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-lg">
            <Image
              src={post.imageURL}
              alt={post.title}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <p className="text-lg text-gray-700">{post?.description}</p>
      </article>
    </section>
  );
}
