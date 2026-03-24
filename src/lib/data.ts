import { prisma } from "./prisma";

export async function getSiteSetting() {
  return prisma.siteSetting.findFirst();
}

export async function getFeaturedServices() {
  return prisma.service.findMany({
    where: { isFeatured: true },
    orderBy: { order: "asc" },
    include: { category: true },
  });
}

export async function getAllServiceCategories() {
  return prisma.serviceCategory.findMany({
    orderBy: { order: "asc" },
    include: { services: { orderBy: { order: "asc" } } },
  });
}

export async function getServiceBySlug(slug: string) {
  return prisma.service.findUnique({
    where: { slug },
    include: {
      category: true,
      galleryItems: true,
      testimonials: true,
    },
  });
}

export async function getLocations() {
  return prisma.location.findMany({
    orderBy: { order: "asc" },
  });
}

export async function getLocationBySlug(slug: string) {
  return prisma.location.findUnique({
    where: { slug },
  });
}

export async function getTestimonials(limit?: number) {
  return prisma.testimonial.findMany({
    where: { isFeatured: true },
    orderBy: { order: "asc" },
    take: limit,
  });
}

export async function getGalleryItems(category?: string) {
  return prisma.galleryItem.findMany({
    where: category ? { category } : undefined,
    orderBy: { order: "asc" },
  });
}

export async function getBlogPosts() {
  return prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
  });
}

export async function getBlogPostBySlug(slug: string) {
  return prisma.blogPost.findUnique({
    where: { slug },
  });
}

