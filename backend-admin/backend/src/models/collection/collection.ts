import {
  DataTypes,
  Model,
  Optional,
  Association,
  BelongsToManyAddAssociationsMixin,
  BelongsToManyAddAssociationMixin,
} from 'sequelize';
import sequelize from '../../config/database.js';
import Product from '../product/product.js';

interface CollectionAttributes {
  id: string;
  name: string;
  description?: string;
}

interface CollectionCreationAttributes
  extends Optional<CollectionAttributes, 'id'> {}

class Collection
  extends Model<CollectionAttributes, CollectionCreationAttributes>
  implements CollectionAttributes
{
  public id!: string;
  public name!: string;
  public description?: string;

  // ✅ Association mixins Sequelize will add
  public addProduct!: BelongsToManyAddAssociationMixin<Product, string>; // collection.addProduct(product)
  public addProducts!: BelongsToManyAddAssociationsMixin<Product, string>; // collection.addProducts([product1, product2])
}

Collection.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
  },
  { sequelize, modelName: 'Collection' }
);

export default Collection;
