import { DataTypes, Model } from 'sequelize';
import sequelize from '../../config/database.js';

class ProductCollection extends Model {
  public productId!: string;
  public collectionId!: string;
}

ProductCollection.init(
  {
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
    },
    collectionId: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    sequelize,
    modelName: 'ProductCollection',
    timestamps: false,
  }
);

export default ProductCollection;
