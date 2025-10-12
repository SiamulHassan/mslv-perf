import { WebsiteSettings } from "../../models/index.js";

export const createWebsiteSettings = async (data: any) => {
  return await WebsiteSettings.create(data);
};

export const getAllWebsiteSettings = async () => {
  return await WebsiteSettings.findAll();
};

export const getWebsiteSettingsById = async (id: string) => {
  return await WebsiteSettings.findByPk(id);
};

export const updateWebsiteSettings = async (id: string, data: any) => {
  const settings = await WebsiteSettings.findByPk(id);
  if (!settings) throw new Error('WebsiteSettings not found');
  return await settings.update(data);
};

export const deleteWebsiteSettings = async (id: string) => {
  const settings = await WebsiteSettings.findByPk(id);
  if (!settings) throw new Error('WebsiteSettings not found');
  await settings.destroy();
  return settings;
};
