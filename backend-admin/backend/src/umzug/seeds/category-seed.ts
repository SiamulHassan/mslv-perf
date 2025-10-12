// seeders/YYYYMMDDHHMMSS-seed-categories.ts
import { QueryInterface } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  const now = new Date();

  // Insert 10 parent categories
  const parentCategories = await queryInterface.bulkInsert('categories', [
    {
      id: crypto.randomUUID(),
      name: 'Electronics',
      slug: 'electronics',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Fashion',
      slug: 'fashion',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Home & Kitchen',
      slug: 'home-kitchen',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Books',
      slug: 'books',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Sports',
      slug: 'sports',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Beauty',
      slug: 'beauty',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Toys',
      slug: 'toys',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Automotive',
      slug: 'automotive',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Health',
      slug: 'health',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Groceries',
      slug: 'groceries',
      createdAt: now,
      updatedAt: now,
    },
  ]);

  // Get Electronics ID (first category inserted)
  const electronics = (parentCategories as any[]).find(
    (cat) => cat.slug === 'electronics'
  );

  // Insert 4 subcategories under Electronics
  if (electronics) {
    await queryInterface.bulkInsert('categories', [
      {
        id: crypto.randomUUID(),
        name: 'Mobile Phones',
        slug: 'mobile-phones',
        parentId: electronics.id,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        name: 'Laptops',
        slug: 'laptops',
        parentId: electronics.id,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        name: 'Cameras',
        slug: 'cameras',
        parentId: electronics.id,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        name: 'Wearables',
        slug: 'wearables',
        parentId: electronics.id,
        createdAt: now,
        updatedAt: now,
      },
    ]);
  }
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.bulkDelete('categories', {}, {});
}
