// migrations/XXXXXXXXXXXXXX-create-website-settings.ts
import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  console.log('Creating table website_settings...');
  await queryInterface.createTable('website_settings', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },

    // Socials
    website: { type: DataTypes.STRING },
    facebook: { type: DataTypes.STRING },
    instagram: { type: DataTypes.STRING },
    twitter: { type: DataTypes.STRING },
    youtube: { type: DataTypes.STRING },
    linkedin: { type: DataTypes.STRING },
    whatsapp: { type: DataTypes.STRING },
    daraz: { type: DataTypes.STRING },
    tiktok: { type: DataTypes.STRING },
    telegram: { type: DataTypes.STRING },

    // SEO
    metaImg: { type: DataTypes.STRING },
    metaTitle: { type: DataTypes.STRING },
    metaDescription: { type: DataTypes.TEXT },

    createdAt: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable('website_settings');
}
