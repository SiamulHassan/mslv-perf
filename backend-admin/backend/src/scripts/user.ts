import sequelize from '../config/database.js'; // adjust the path to your sequelize instance

import bcrypt from 'bcrypt';
import { Role, User } from '../models/index.js';

const createUserAdmin = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established ✅');

    // check if role exists
    let userRole = await Role.findOne({ where: { name: 'user' } });
    if (!userRole) {
      userRole = await Role.create({
        name: 'user',
        isActive: true,
        permissions: [],
      });
      console.log('Admin role created');
    }

    // check if user exists
    const existingUser = await User.findOne({
      where: { email: 'info@thinkcrypt.io' },
    });
    if (existingUser) {
      console.log('Admin user already exists ✅');
      return;
    }

    // hash password
    const hashedPassword = await bcrypt.hash('11223344', 10);

    // create user
    const adminUser = await User.create({
      name: 'User',
      roleId: userRole.id,
      email: 'info@thinkcryptGT.io',
      password: hashedPassword,
    });

    // set role (if you have association set up)
    if ('setRole' in adminUser && typeof adminUser.setRole === 'function') {
      await adminUser.setRole(userRole);
    } else {
      // if association is different, adjust accordingly
      await adminUser.update({ roleId: userRole.id });
    }

    console.log('✅ Admin user created successfully!');
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    await sequelize.close();
  }
};

createUserAdmin();
