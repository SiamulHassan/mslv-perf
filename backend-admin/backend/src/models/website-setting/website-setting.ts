// src/models/WebsiteSettings.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface WebsiteSettingsAttributes {
  id: string;

  // socials
  website?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  twitter?: string | null;
  youtube?: string | null;
  linkedin?: string | null;
  whatsapp?: string | null;
  daraz?: string | null;
  tiktok?: string | null;
  telegram?: string | null;

  // seo
  metaImg?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;

  createdAt?: Date;
  updatedAt?: Date;
}

type WebsiteSettingsCreationAttributes = Optional<
  WebsiteSettingsAttributes,
  'id' | 'createdAt' | 'updatedAt'
>;

class WebsiteSettings
  extends Model<WebsiteSettingsAttributes, WebsiteSettingsCreationAttributes>
  implements WebsiteSettingsAttributes
{
  public id!: string;

  public website?: string | null;
  public facebook?: string | null;
  public instagram?: string | null;
  public twitter?: string | null;
  public youtube?: string | null;
  public linkedin?: string | null;
  public whatsapp?: string | null;
  public daraz?: string | null;
  public tiktok?: string | null;
  public telegram?: string | null;

  public metaImg?: string | null;
  public metaTitle?: string | null;
  public metaDescription?: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

WebsiteSettings.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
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

    metaImg: { type: DataTypes.STRING },
    metaTitle: { type: DataTypes.STRING },
    metaDescription: { type: DataTypes.TEXT },
  },
  {
    sequelize,
    modelName: 'WebsiteSettings',
    tableName: 'website_settings',
    timestamps: true,
  }
);

export default WebsiteSettings;
