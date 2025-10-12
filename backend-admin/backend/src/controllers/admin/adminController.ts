import { Admin } from '../../models/index.js';

export const updateAdmin = async (req: any, res: any) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findByPk(id);
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'admin not found',
      });
    }

    // Update role
    const updatedAdmin = await admin.update({ ...req.body });

    res.json({
      success: true,
      admins: updatedAdmin,
      message: 'Role updated successfully',
    });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const deleteAdmin = async (req: any, res: any) => {
  try {
    const admin = await Admin.findByPk(req.params.id);

    if (!admin) return res.status(404).json({ message: 'admin not found' });

    await admin.destroy();

    res.json({ message: 'admin deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
