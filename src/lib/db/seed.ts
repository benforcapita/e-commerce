import { db } from './index';
import { categories, products, productImages } from './schema';
import type { Category } from '../../types';

const sampleCategories = [
  {
    name: 'Paintings',
    slug: 'paintings',
    description: 'Original artwork and prints',
    image: '/categories/paintings.jpg',
  },
  {
    name: 'Abstract Art',
    slug: 'abstract-art',
    description: 'Contemporary abstract paintings',
    image: '/categories/abstract.jpg',
  },
  {
    name: 'Landscapes',
    slug: 'landscapes',
    description: 'Beautiful landscape paintings',
    image: '/categories/landscapes.jpg',
  },
  {
    name: 'Portraits',
    slug: 'portraits',
    description: 'Portrait paintings and artwork',
    image: '/categories/portraits.jpg',
  },
];

const samplePaintings = [
  {
    name: 'Sunset Over Mountains',
    slug: 'sunset-over-mountains',
    description: 'A breathtaking landscape painting depicting a vibrant sunset over majestic mountain peaks. The warm colors of orange, pink, and purple blend seamlessly across the sky, while the silhouetted mountains create a dramatic contrast.',
    shortDescription: 'Vibrant sunset landscape with mountain silhouettes',
    price: '1250.00',
    stock: 1,
    featured: true,
    status: 'published' as const,
    isAuction: true,
    auctionStartPrice: '800.00',
    auctionCurrentPrice: '950.00',
    auctionStartDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    auctionEndDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    artist: 'Sarah Mitchell',
    artYear: 2023,
    medium: 'Oil on Canvas',
    dimensions: '36 x 24 inches',
    artStyle: 'Realism',
    images: [
      { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', altText: 'Sunset Over Mountains painting', position: 0 },
      { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', altText: 'Detail view', position: 1 },
    ],
  },
  {
    name: 'Abstract Dreams',
    slug: 'abstract-dreams',
    description: 'A captivating abstract composition featuring bold geometric shapes and vibrant colors. This piece explores the intersection of conscious and subconscious thought through dynamic brushstrokes and color relationships.',
    shortDescription: 'Bold abstract composition with geometric elements',
    price: '875.00',
    stock: 1,
    featured: true,
    status: 'published' as const,
    isAuction: true,
    auctionStartPrice: '500.00',
    auctionCurrentPrice: '675.00',
    auctionStartDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    auctionEndDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    artist: 'Marcus Rodriguez',
    artYear: 2023,
    medium: 'Acrylic on Canvas',
    dimensions: '30 x 40 inches',
    artStyle: 'Abstract',
    images: [
      { url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800', altText: 'Abstract Dreams painting', position: 0 },
    ],
  },
  {
    name: 'Elderly Wisdom',
    slug: 'elderly-wisdom',
    description: 'A touching portrait of an elderly gentleman, capturing decades of life experience in weathered features and kind eyes. Painted with masterful attention to detail and emotional depth.',
    shortDescription: 'Detailed portrait capturing life experience and wisdom',
    price: '2100.00',
    stock: 1,
    featured: true,
    status: 'published' as const,
    isAuction: false,
    artist: 'Elena Kowalski',
    artYear: 2022,
    medium: 'Oil on Canvas',
    dimensions: '24 x 18 inches',
    artStyle: 'Realism',
    images: [
      { url: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=800', altText: 'Elderly Wisdom portrait', position: 0 },
    ],
  },
  {
    name: 'Ocean Waves at Dawn',
    slug: 'ocean-waves-at-dawn',
    description: 'A serene seascape capturing the gentle motion of ocean waves as the first light of dawn breaks across the horizon. The painting evokes a sense of peace and renewal.',
    shortDescription: 'Peaceful seascape with dawn lighting',
    price: '1450.00',
    stock: 1,
    featured: true,
    status: 'published' as const,
    isAuction: true,
    auctionStartPrice: '900.00',
    auctionCurrentPrice: '1100.00',
    auctionStartDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    auctionEndDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    artist: 'David Chen',
    artYear: 2023,
    medium: 'Watercolor',
    dimensions: '22 x 30 inches',
    artStyle: 'Impressionism',
    images: [
      { url: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800', altText: 'Ocean Waves at Dawn', position: 0 },
    ],
  },
  {
    name: 'Urban Symphony',
    slug: 'urban-symphony',
    description: 'A dynamic cityscape painting that captures the energy and rhythm of urban life. Towering buildings create a symphony of lines and shadows against a dramatic sky.',
    shortDescription: 'Dynamic cityscape with dramatic lighting',
    price: '1680.00',
    stock: 1,
    featured: false,
    status: 'published' as const,
    isAuction: true,
    auctionStartPrice: '1200.00',
    auctionCurrentPrice: '1350.00',
    auctionStartDate: new Date(),
    auctionEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    artist: 'James Thompson',
    artYear: 2023,
    medium: 'Mixed Media',
    dimensions: '48 x 32 inches',
    artStyle: 'Contemporary',
    images: [
      { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800', altText: 'Urban Symphony cityscape', position: 0 },
    ],
  },
  {
    name: 'Floral Burst',
    slug: 'floral-burst',
    description: 'A vibrant still life featuring an explosion of colorful spring flowers. Each petal is rendered with careful attention to light and shadow, creating a joyful celebration of nature.',
    shortDescription: 'Colorful spring flower still life',
    price: '750.00',
    stock: 1,
    featured: false,
    status: 'published' as const,
    isAuction: false,
    artist: 'Isabella Martinez',
    artYear: 2023,
    medium: 'Oil on Canvas',
    dimensions: '20 x 16 inches',
    artStyle: 'Realism',
    images: [
      { url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800', altText: 'Floral Burst still life', position: 0 },
    ],
  },
];

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Insert categories
    console.log('📁 Seeding categories...');
    const insertedCategories = await db.insert(categories).values(sampleCategories).returning() as Category[];

    if (Array.isArray(insertedCategories)) {
      console.log(`✅ Inserted ${insertedCategories.length} categories`);
    } else {
      console.log('❌ Failed to insert categories');
    }

    // Get the paintings category ID
    const paintingsCategory = insertedCategories.find((cat: Category) => cat.slug === 'paintings');
    const abstractCategory = insertedCategories.find((cat: Category) => cat.slug === 'abstract-art');
    const landscapeCategory = insertedCategories.find((cat: Category) => cat.slug === 'landscapes');
    const portraitCategory = insertedCategories.find((cat: Category) => cat.slug === 'portraits');

    // Insert products with category assignments
    console.log('🎨 Seeding paintings...');
    const paintingsToInsert = samplePaintings.map(painting => {
      let categoryId = paintingsCategory?.id;
      
      if (painting.artStyle === 'Abstract') {
        categoryId = abstractCategory?.id;
      } else if (painting.artStyle === 'Realism' && painting.name.includes('Portrait')) {
        categoryId = portraitCategory?.id;
      } else if (painting.name.includes('Mountains') || painting.name.includes('Ocean')) {
        categoryId = landscapeCategory?.id;
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { images, ...productData } = painting;
      return {
        ...productData,
        categoryId,
      };
    });

    const insertedProducts = await db.insert(products).values(paintingsToInsert).returning();
    console.log(`✅ Inserted ${insertedProducts.length} paintings`);

    // Insert product images
    console.log('🖼️ Seeding product images...');
    const imagesToInsert: { productId: number; url: string; altText: string; position: number }[] = [];
    
    insertedProducts.forEach((product, index) => {
      const originalPainting = samplePaintings[index];
      if (originalPainting.images) {
        originalPainting.images.forEach(image => {
          imagesToInsert.push({
            productId: product.id,
            url: image.url,
            altText: image.altText,
            position: image.position,
          });
        });
      }
    });

    if (imagesToInsert.length > 0) {
      await db.insert(productImages).values(imagesToInsert);
      console.log(`✅ Inserted ${imagesToInsert.length} product images`);
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log(`
📊 Seeding Summary:
   - Categories: ${insertedCategories.length}
   - Paintings: ${insertedProducts.length}
   - Images: ${imagesToInsert.length}
   - Auctions: ${samplePaintings.filter(p => p.isAuction).length}
`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Self-executing function for standalone script usage
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log('✅ Seeding script completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding script failed:', error);
      process.exit(1);
    });
}
