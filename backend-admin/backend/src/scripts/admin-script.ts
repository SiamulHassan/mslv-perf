// src/seeders/seedAdmin.ts
import dotenv from 'dotenv';
dotenv.config();

import sequelize from '../config/database.js';
import { Admin, AdminRole } from '../models/index.js';
import { createAdmin } from '../services/admin/admin-sevices.js';

const createAdminUser = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ DB Connected');

    // Create SuperAdmin role
    let role = await AdminRole.findOne({ where: { name: 'SuperAdmin' } });
    if (!role) {
      role = await AdminRole.create({
        name: 'SuperAdmin',
        permissions: ['ALL'],
        isActive: true,
      });
      console.log('✅ AdminRole created');
    }

    // Create SuperAdmin user
    const adminData = {
      name: 'Super Admin',
      email: 'info@thinkcrypt.io',
      password: 'smirnoff',
      roleId: role.id,
      username: 'superadmin',
    };

    const existingAdmin = await Admin.findOne({
      where: { email: adminData.email },
    });
    if (!existingAdmin) {
      await createAdmin(adminData);
      console.log('✅ Admin user created successfully');
    } else {
      console.log('⚠️ Admin user already exists');
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed', err);
    process.exit(1);
  }
};

createAdminUser();
