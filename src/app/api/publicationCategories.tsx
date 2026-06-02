import prisma from "@/lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";

export default async function handler(req:NextApiRequest, res:NextApiResponse) {
    try {
      const categories = await prisma.publicationCategory.findMany();
      res.status(200).json(categories);
    } catch (error) {
      console.error("API error in /api/publicationCategories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  }
  