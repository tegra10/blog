import prisma from "@/service/db";
import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

export const GET = async () => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(
      {
        message: "GET blog route is working",
        database: "Connected to MongoDB successfully",
        posts,
      },
      { status: 200 },
    );
  } catch (err) {
    console.error("Error fetching posts:", err);
    return NextResponse.json(
      {
        message: "GET blog route is working",
        database: "Could not connect to MongoDB",
        ...(process.env.NODE_ENV !== "production" && {
          error: err instanceof Error ? err.message : "Unknown error",
        }),
      },
      { status: 500 },
    );
  }
};

export const POST = async (req: Request) => {
  try {
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const image = formData.get("image") as File | null;

    if (!title || !description || !category) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    let imageUrl: string | null = null;

    if (image && image.size > 0) {
      try {
        const buffer = Buffer.from(await image.arrayBuffer());
        const fileName = `${randomUUID()}-${image.name.replace(/[^a-zA-Z0-9.-]/g, "")}`;
        const uploadDir = path.join(process.cwd(), "public", "uploads");
        const imagePath = path.join(uploadDir, fileName);

        await fs.promises.mkdir(uploadDir, { recursive: true });
        await fs.promises.writeFile(imagePath, buffer);
        imageUrl = `/uploads/${fileName}`;
      } catch (error) {
        console.error("Error saving image:", error);
        imageUrl = null;
      }
    }

    const newPost = await prisma.post.create({
      data: {
        title,
        description,
        category,
        imageURL: imageUrl,
      },
    });

    return NextResponse.json(
      {
        message: "Blog post created successfully",
        database: "Connected to MongoDB successfully",
        post: newPost,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("Error creating post:", err);
    return NextResponse.json(
      {
        message: err instanceof Error ? err.message : "Could not create post",
      },
      { status: 500 },
    );
  }
};
