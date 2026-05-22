import prisma from "@/service/db";
import type { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { writeFile, unlink } from "fs/promises";
import path from "path";

export const GET = async (req: Request) => {
  try {
    const id = req.url.split("/blog/")[1];
    if (!id) {
      return NextResponse.json({ message: "Invalid id" }, { status: 400 });
    }

    const post = await prisma.post.findUnique({
      where: { id },
    });

    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }
    return NextResponse.json({ Message: "Success!", post }, { status: 200 });
  } catch (err) {
    console.error("Error fetching post:", err);
    return NextResponse.json(
      {
        message: "Error in blog route",
        ...(process.env.NODE_ENV !== "production" && {
          error: err instanceof Error ? err.message : "Unknown error",
        }),
      },
      { status: 500 },
    );
  }
};

export const PUT = async (req: Request) => {
  try {
    const id = new URL(req.url).pathname.split("/blog/")[1];
    const formData = await req.formData();
    if (!id) {
      return NextResponse.json({ message: "Invalid id" }, { status: 400 });
    }

    const existingPost = await prisma.post.findUnique({
      where: { id },
    });

    if (!existingPost) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const newImage = formData.get("image") as File | null;

    if (!title || !description || !category) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    const updatedData: Prisma.PostUpdateInput = {
      title,
      description,
      category,
    };

    if (newImage) {
      if (existingPost.imageURL) {
        try {
          const oldImagePath = existingPost.imageURL.split("/uploads/")[1];
          await unlink(
            path.join(process.cwd(), "public", "uploads", oldImagePath),
          );
        } catch {
          throw new Error("Error in updating image");
        }
      }
      const buffer = Buffer.from(await newImage.arrayBuffer());
      const fileName = `${Date.now()}-${newImage.name}`;
      const imagePath = path.join(process.cwd(), "public", "uploads", fileName);
      await writeFile(imagePath, buffer);
      updatedData.imageURL = `/uploads/${fileName}`;
    }

    const post = await prisma.post.update({
      where: { id },
      data: updatedData,
    });

    return NextResponse.json({ Message: "Success!", post }, { status: 200 });
  } catch (err) {
    console.error("Error updating post:", err);
    return NextResponse.json(
      {
        message: "Error in blog route",
        ...(process.env.NODE_ENV !== "production" && {
          error: err instanceof Error ? err.message : "Unknown error",
        }),
      },
      { status: 500 },
    );
  }
};

export const DELETE = async (req: Request) => {
  try {
    const id = new URL(req.url).pathname.split("/blog/")[1];
    if (!id) {
      return NextResponse.json({ message: "Invalid id" }, { status: 400 });
    }

    const post = await prisma.post.findUnique({
      where: { id },
    });

    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    if (post.imageURL) {
      try {
        const imagePath = post.imageURL.split("/uploads/")[1];
        if (imagePath) {
          await unlink(
            path.join(process.cwd(), "public", "uploads", imagePath),
          );
        }
      } catch {
        throw new Error("Error in deleting image");
      }
    }

    await prisma.post.delete({
      where: { id },
    });

    return NextResponse.json({ Message: "Success!" }, { status: 200 });
  } catch (err) {
    console.error("Error deleting post:", err);
    return NextResponse.json(
      {
        message: "Error in blog route",
        ...(process.env.NODE_ENV !== "production" && {
          error: err instanceof Error ? err.message : "Unknown error",
        }),
      },
      { status: 500 },
    );
  }
};
