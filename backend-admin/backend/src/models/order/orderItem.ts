// src/models/orderItem.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface OrderItemAttributes {
  id: string;
  name: string;
  image?: string;
  productId: string;
  qty: number;
  price: number;
  totalPrice?: number;
  vat?: number;
  orderId: string;
}

type OrderItemCreationAttributes = Optional<
  OrderItemAttributes,
  'id' | 'image' | 'vat' | 'totalPrice'
>;

class OrderItem
  extends Model<OrderItemAttributes, OrderItemCreationAttributes>
  implements OrderItemAttributes
{
  public id!: string;
  public name!: string;
  public image?: string;
  public productId!: string;
  public qty!: number;
  public price!: number;
  public totalPrice?: number;
  public vat?: number;
  public orderId!: string;
}

OrderItem.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    image: DataTypes.STRING,
    qty: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.FLOAT, allowNull: false },
    totalPrice: DataTypes.FLOAT,
    vat: DataTypes.FLOAT,
    productId: { type: DataTypes.UUID, allowNull: false },
    orderId: { type: DataTypes.UUID, allowNull: false },
  },
  {
    sequelize,
    tableName: 'order_items',
    timestamps: true,
  }
);

export default OrderItem;
