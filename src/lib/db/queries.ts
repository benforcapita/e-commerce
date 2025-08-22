import { db } from './index';
import { products, productImages, categories, bids } from './schema';
import { eq, and, gte, lte, desc, asc, sql, isNull } from 'drizzle-orm';
import type { Product, PaginatedResponse } from '../../types';

// Get products with pagination and filters
export async function getProducts(filters: {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  isAuction?: boolean;
} = {}) {
  const {
    page = 1,
    limit = 12,
    category,
    search,
    featured,
    minPrice,
    maxPrice,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    isAuction,
  } = filters;

  const offset = (page - 1) * limit;

  // Build where conditions
  const whereConditions = [];

  // Only published products
  whereConditions.push(eq(products.status, 'published'));

  if (featured !== undefined) {
    whereConditions.push(eq(products.featured, featured));
  }

  if (isAuction !== undefined) {
    whereConditions.push(eq(products.isAuction, isAuction));
  }

  if (category) {
    // Join with categories to filter by slug
    whereConditions.push(eq(categories.slug, category));
  }

  if (search) {
    whereConditions.push(
      sql`${products.name} ILIKE ${`%${search}%`} OR ${products.description} ILIKE ${`%${search}%`} OR ${products.artist} ILIKE ${`%${search}%`}`
    );
  }

  if (minPrice !== undefined) {
    whereConditions.push(gte(products.price, minPrice.toString()));
  }

  if (maxPrice !== undefined) {
    whereConditions.push(lte(products.price, maxPrice.toString()));
  }

  // Build order by
  const orderBy = sortOrder === 'asc' ? asc : desc;
  let orderColumn;
  switch (sortBy) {
    case 'price':
      orderColumn = products.price;
      break;
    case 'name':
      orderColumn = products.name;
      break;
    case 'createdAt':
    default:
      orderColumn = products.createdAt;
      break;
  }

  // Get total count for pagination
  const totalResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .where(and(...whereConditions));

  const total = totalResult[0]?.count || 0;
  const totalPages = Math.ceil(total / limit);

  // Get products with images and category
  const result = await db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      description: products.description,
      shortDescription: products.shortDescription,
      price: products.price,
      comparePrice: products.comparePrice,
      sku: products.sku,
      stock: products.stock,
      weight: products.weight,
      featured: products.featured,
      status: products.status,
      categoryId: products.categoryId,
      isAuction: products.isAuction,
      auctionStartPrice: products.auctionStartPrice,
      auctionCurrentPrice: products.auctionCurrentPrice,
      auctionEndDate: products.auctionEndDate,
      auctionStartDate: products.auctionStartDate,
      artist: products.artist,
      artYear: products.artYear,
      medium: products.medium,
      dimensions: products.dimensions,
      artStyle: products.artStyle,
      createdAt: products.createdAt,
      updatedAt: products.updatedAt,
      category: {
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
      },
    })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .where(and(...whereConditions))
    .orderBy(orderBy(orderColumn))
    .limit(limit)
    .offset(offset);

  // Get images for each product
  const productIds = result.map(p => p.id);
  const images = productIds.length > 0 ? await db
    .select()
    .from(productImages)
    .where(sql`${productImages.productId} IN (${sql.join(productIds.map(id => sql`${id}`), sql`,`)})`)
    .orderBy(asc(productImages.position)) : [];

  // Combine data
  const productsWithImages = result.map(product => ({
    ...product,
    images: images.filter(img => img.productId === product.id),
  }));

  return {
    data: productsWithImages,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
}

// Get featured products
export async function getFeaturedProducts(limit = 8) {
  const result = await db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      description: products.description,
      shortDescription: products.shortDescription,
      price: products.price,
      comparePrice: products.comparePrice,
      sku: products.sku,
      stock: products.stock,
      weight: products.weight,
      featured: products.featured,
      status: products.status,
      categoryId: products.categoryId,
      isAuction: products.isAuction,
      auctionStartPrice: products.auctionStartPrice,
      auctionCurrentPrice: products.auctionCurrentPrice,
      auctionEndDate: products.auctionEndDate,
      auctionStartDate: products.auctionStartDate,
      artist: products.artist,
      artYear: products.artYear,
      medium: products.medium,
      dimensions: products.dimensions,
      artStyle: products.artStyle,
      createdAt: products.createdAt,
      updatedAt: products.updatedAt,
    })
    .from(products)
    .where(and(eq(products.featured, true), eq(products.status, 'published')))
    .orderBy(desc(products.createdAt))
    .limit(limit);

  // Get images for each product
  const productIds = result.map(p => p.id);
  const images = productIds.length > 0 ? await db
    .select()
    .from(productImages)
    .where(sql`${productImages.productId} IN (${sql.join(productIds.map(id => sql`${id}`), sql`,`)})`)
    .orderBy(asc(productImages.position)) : [];

  return result.map(product => ({
    ...product,
    images: images.filter(img => img.productId === product.id),
  }));
}

// Get active auctions
export async function getActiveAuctions(limit = 10) {
  const now = new Date();
  
  const result = await db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      description: products.description,
      shortDescription: products.shortDescription,
      price: products.price,
      comparePrice: products.comparePrice,
      sku: products.sku,
      stock: products.stock,
      weight: products.weight,
      featured: products.featured,
      status: products.status,
      categoryId: products.categoryId,
      isAuction: products.isAuction,
      auctionStartPrice: products.auctionStartPrice,
      auctionCurrentPrice: products.auctionCurrentPrice,
      auctionEndDate: products.auctionEndDate,
      auctionStartDate: products.auctionStartDate,
      artist: products.artist,
      artYear: products.artYear,
      medium: products.medium,
      dimensions: products.dimensions,
      artStyle: products.artStyle,
      createdAt: products.createdAt,
      updatedAt: products.updatedAt,
    })
    .from(products)
    .where(
      and(
        eq(products.isAuction, true),
        eq(products.status, 'published'),
        gte(products.auctionEndDate, now.toISOString()),
        lte(products.auctionStartDate, now.toISOString())
      )
    )
    .orderBy(asc(products.auctionEndDate))
    .limit(limit);

  // Get images for each product
  const productIds = result.map(p => p.id);
  const images = productIds.length > 0 ? await db
    .select()
    .from(productImages)
    .where(sql`${productImages.productId} IN (${sql.join(productIds.map(id => sql`${id}`), sql`,`)})`)
    .orderBy(asc(productImages.position)) : [];

  return result.map(product => ({
    ...product,
    images: images.filter(img => img.productId === product.id),
  }));
}

// Get product by slug
export async function getProductBySlug(slug: string) {
  const result = await db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      description: products.description,
      shortDescription: products.shortDescription,
      price: products.price,
      comparePrice: products.comparePrice,
      sku: products.sku,
      stock: products.stock,
      weight: products.weight,
      featured: products.featured,
      status: products.status,
      categoryId: products.categoryId,
      isAuction: products.isAuction,
      auctionStartPrice: products.auctionStartPrice,
      auctionCurrentPrice: products.auctionCurrentPrice,
      auctionEndDate: products.auctionEndDate,
      auctionStartDate: products.auctionStartDate,
      artist: products.artist,
      artYear: products.artYear,
      medium: products.medium,
      dimensions: products.dimensions,
      artStyle: products.artStyle,
      createdAt: products.createdAt,
      updatedAt: products.updatedAt,
      category: {
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
      },
    })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.slug, slug))
    .limit(1);

  if (result.length === 0) {
    return null;
  }

  const product = result[0];

  // Get images
  const images = await db
    .select()
    .from(productImages)
    .where(eq(productImages.productId, product.id))
    .orderBy(asc(productImages.position));

  return {
    ...product,
    images,
  };
}

// Get all categories
export async function getCategories() {
  return await db
    .select()
    .from(categories)
    .orderBy(asc(categories.name));
}

// Get root categories (no parent)
export async function getRootCategories() {
  return await db
    .select()
    .from(categories)
    .where(isNull(categories.parentId))
    .orderBy(asc(categories.name));
}
