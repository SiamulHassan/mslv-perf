// src/models/order.ts
import {
  DataTypes,
  Model,
  Optional,
  HasManyAddAssociationMixin,
  HasManyGetAssociationsMixin,
} from 'sequelize';
import sequelize from '../../config/database.js';
import Counter from '../counter/counter.js';
import OrderItem from './orderItem.js';

interface OrderItemAttributes {
  id?: string;
  name: string;
  image?: string;
  productId: string;
  qty: number;
  price: number;
  totalPrice?: number;
  vat?: number;
  orderId?: string;
}

interface OrderAttributes {
  id: string;
  userId?: string | null;
  invoice?: string;
  items?: OrderItemAttributes[];
  total: number;
  returnAmount: number;
  vat: number;
  subTotal: number;
  couponCode?: string | null; // ✅ added
  isPaid: boolean;
  paidAmount: number;
  dueAmount: number;
  address?: object | null;
  status: string;
  orderDate: Date;
  isCancelled: boolean;
  discount: number;
  isDelivered: boolean;
  note?: string;
  courier?: string;
  trackingNumber: string;
  paymentMethod: string;
  isAgreedWithTerms: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

type OrderCreationAttributes = Optional<
  OrderAttributes,
  | 'id'
  | 'invoice'
  | 'items'
  | 'couponCode'
  | 'userId'
  | 'address'
  | 'note'
  | 'courier'
>;
export type OrderStatus =
  | 'pending'
  | 'order-placed'
  | 'shipped'
  | 'delivered'
  | 'canceled'
  | 'returned';
class Order
  extends Model<OrderAttributes, OrderCreationAttributes>
  implements OrderAttributes
{
  public id!: string;
  public userId?: string | null;
  public invoice?: string;
  public total!: number;
  public returnAmount!: number;
  public vat!: number;
  public subTotal!: number;
  public couponCode?: string | null; // ✅
  public isPaid!: boolean;
  public paidAmount!: number;
  public dueAmount!: number;
  public address?: object | null;
  public status!: OrderStatus;
  public orderDate!: Date;
  public isCancelled!: boolean;
  public discount!: number;
  public isDelivered!: boolean;
  public note?: string;
  public courier?: string;
  public paymentMethod!: string;
  public isAgreedWithTerms!: boolean;
  public trackingNumber!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  public addItem!: HasManyAddAssociationMixin<OrderItem, string>;
  // 👇 Add association property
  declare items?: OrderItem[];

  // Optional mixin if you use order.getItems()
  declare getItems: HasManyGetAssociationsMixin<OrderItem>;
}

Order.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true, // ✅ userId can be null for guest checkout
      references: {
        model: 'users', // table name
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    },
    couponCode: {
      type: DataTypes.STRING,
      allowNull: true,
      // type: DataTypes.UUID,
    },
    invoice: { type: DataTypes.STRING, unique: true },
    total: { type: DataTypes.FLOAT, defaultValue: 0, allowNull: false },
    returnAmount: { type: DataTypes.FLOAT, defaultValue: 0, allowNull: false },
    vat: { type: DataTypes.FLOAT, defaultValue: 0, allowNull: false },
    subTotal: { type: DataTypes.FLOAT, defaultValue: 0, allowNull: false },
    isPaid: { type: DataTypes.BOOLEAN, defaultValue: false },
    paidAmount: { type: DataTypes.FLOAT, defaultValue: 0 },
    dueAmount: { type: DataTypes.FLOAT, defaultValue: 0 },
    address: { type: DataTypes.JSONB, allowNull: true },
    status: {
      type: DataTypes.ENUM(
        'pending',
        'order-placed',
        'shipped',
        'delivered',
        'canceled',
        'returned'
      ),
      defaultValue: 'order-placed',
    },
    orderDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    isCancelled: { type: DataTypes.BOOLEAN, defaultValue: false },
    discount: { type: DataTypes.FLOAT, defaultValue: 0 },
    isDelivered: { type: DataTypes.BOOLEAN, defaultValue: false },
    note: { type: DataTypes.STRING },
    courier: { type: DataTypes.STRING },
    paymentMethod: { type: DataTypes.STRING },
    isAgreedWithTerms: { type: DataTypes.BOOLEAN, defaultValue: false },
    trackingNumber: {
      type: DataTypes.STRING(6),
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    tableName: 'orders',
    timestamps: true,
    hooks: {
      beforeCreate: async (order: Order) => {
        let counter = await Counter.findOne({ where: { slug: 'order' } });
        if (!counter) {
          counter = await Counter.create({ slug: 'order', sequenceValue: 0 });
        }
        counter.sequenceValue += 1;
        await counter.save();

        order.invoice = counter.sequenceValue.toString().padStart(4, '0');
        // ✅ Tracking number (6-digit random, ensure uniqueness)
        let uniqueTracking: string | null = null;
        let isUnique = false;

        while (!isUnique) {
          uniqueTracking = Math.floor(
            100000 + Math.random() * 900000
          ).toString(); // 6-digit
          const exists = await Order.findOne({
            where: { trackingNumber: uniqueTracking },
          });
          if (!exists) {
            isUnique = true;
          }
        }

        order.trackingNumber = uniqueTracking!;
      },
    },
  }
);

export default Order;
