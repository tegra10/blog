"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SendHorizontal, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BlogPostInterface } from "@/types/types";

const PostGalery = () => {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPostInterface[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/blog");
        if (!response.ok) {
          throw new Error("An error occured");
        }

        const data = await response.json();
        setPosts(data.posts);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const categories = Array.from(new Set(posts.map((post) => post.category)));

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      const response = await fetch(`/api/blog/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      const updatedPosts = posts.filter((post) => post.id !== id);
      setPosts(updatedPosts);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete post");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-4 sm:px-6">
      <div className="mb-6 flex flex-wrap justify-center gap-3">
        <Button
          className={`px-4 py-2 rounded-lg font-medium ${selectedCategory === "All" ? "bg-blue-500  hover:bg-blue-400" : "bg-gray-100 shadow-none text-grey-500 hover:text-white hover:bg-blue-500"}`}
          onClick={() => setSelectedCategory("All")}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            className={`px-4 py-2 rounded-lg font-medium ${selectedCategory === category ? "bg-blue-500 hover:bg-blue-400" : "bg-gray-100 shadow-none text-grey-500 hover:text-white hover:bg-blue-500"}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {filteredPosts.length === 0 ? (
        <p className="text-center text-gray-500">No posts found.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <Card key={post?.id} className="overflow-hidden">
              {post.imageURL && (
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={post?.imageURL}
                    alt={post?.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{post?.title}</CardTitle>
                <CardDescription>{post?.category}</CardDescription>
                <CardAction>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(post?.id)}
                    aria-label={`Delete ${post?.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-gray-600">
                  {post?.description}
                </p>
              </CardContent>
              <CardFooter className="border-t justify-between pt-4">
                <div className="flex gap-2">
                  <Link href={`/blog/${post?.id}`}>
                    <Button variant="outline">
                      <SendHorizontal className="h-4 w-4" />
                      Read
                    </Button>
                  </Link>
                  <Link href={`/blog/edit/${post?.id}`}>
                    <Button className="bg-yellow-500 hover:bg-yellow-400">
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    className="bg-red-500 hover:bg-red-400"
                    onClick={() => handleDelete(post.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Link href={`/blog/${post?.id}`}>
                  <Button className="bg-blue-500 hover:bg-blue-400">
                    <SendHorizontal className="h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};

export default PostGalery;
