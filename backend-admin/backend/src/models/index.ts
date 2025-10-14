// src/models/index.ts
import sequelize from '../config/database.js';
import { Role } from './role/index.js';
import { User } from './user/index.js';
import { Admin, AdminRole } from './admin/index.js';
import { Category } from './category/index.js';
import Product from './product/product.js';
import File from './File/file.js';
import Contact from './contact-us/contact.js';
import AboutUs from './about-us/about-us.js';
import TermsConditions from './terms-conditions/termsConditions.js';
import RefundPolicy from './refund-policy/refundPolicy.js';
import Faq from './faq/faq.js';
import Blog from './blog/blog.js';
import HowToOrder from './how-to-order/how-to-order.js';
import Collection from './collection/collection.js';
import ProductCollection from './collection/productCollection.js';
import Banner from './banner/banner.js';
// import ProductVariation from './product/productVariation.js';
import Order from './order/order.js';
import OrderItem from './order/orderItem.js';
import Counter from './counter/counter.js';
import Coupon from './coupon/coupon.js';
import HomeBanner from './home-banner/homeBanner.js';
import WebsiteSettings from './website-setting/website-setting.js';
import ContactForm from './contact-form/model.js';
import ProductCode from './product-code/productCode.js';
import PrivacyPolicy from './privacy-policy/privacyPolicy.js';

// Associations
Role.hasMany(User, { foreignKey: 'roleId', as: 'users' });
User.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });

// AdminRole.hasMany(Admin, { foreignKey: 'roleId', as: 'admins' });
// Admin.belongsTo(AdminRole, { foreignKey: 'roleId', as: 'role' });
AdminRole.hasMany(Admin, { foreignKey: 'roleId', as: 'admins' });

Admin.belongsTo(AdminRole, { foreignKey: 'roleId', as: 'role' });
// Category self-association
Category.hasMany(Category, {
  foreignKey: 'parentId',
  as: 'subcategories',
});
Category.belongsTo(Category, {
  foreignKey: 'parentId',
  as: 'parent',
});
// Product
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'parent' });
Product.belongsTo(Category, {
  foreignKey: 'subCategoryId',
  as: 'subcategories',
});
//
// Product ↔ Collection (Many-to-Many)
Product.belongsToMany(Collection, {
  through: ProductCollection,
  foreignKey: 'productId',
  otherKey: 'collectionId',
  as: 'collections',
});

Collection.belongsToMany(Product, {
  through: ProductCollection,
  foreignKey: 'collectionId',
  otherKey: 'productId',
  as: 'products',
});
// user -- order
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });
// Order
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(OrderItem, {
  foreignKey: 'productId',
  onDelete: 'CASCADE', // important
  hooks: true, // required for CASCADE to work
});

// models/orderItem.ts
OrderItem.belongsTo(Product, {
  foreignKey: 'productId',
  onDelete: 'CASCADE',
});
// OrderItem.belongsTo(Product, { foreignKey: 'productId' });
//
// Coupon ↔ Category
Coupon.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
Category.hasMany(Coupon, { foreignKey: 'categoryId', as: 'coupons' });
Order.belongsTo(Coupon, {
  foreignKey: 'couponCode',
  targetKey: 'code',
  as: 'coupon',
});
Coupon.hasMany(Order, {
  foreignKey: 'couponCode',
  sourceKey: 'code',
  as: 'orders',
});
// Export all models and sequelize instance
export {
  sequelize as default,
  Role,
  User,
  AdminRole,
  Admin,
  Category,
  Product,
  File,
  AboutUs,
  Contact,
  TermsConditions,
  RefundPolicy,
  Blog,
  HowToOrder,
  Collection,
  ProductCollection,
  Banner,
  Faq,
  Counter,
  Order,
  OrderItem,
  Coupon,
  HomeBanner,
  WebsiteSettings,
  ContactForm,
  ProductCode,
  PrivacyPolicy,
};
