import {
  settingsSections,
  appearanceOptions,
  notificationOptions,
  privacyOptions,
  securityOptions,
} from '../data/settingsData';

export function getSettingsSections() {
  return settingsSections;
}

export function getAppearanceOptions() {
  return appearanceOptions;
}

export function getNotificationOptions() {
  return notificationOptions;
}

export function getPrivacyOptions() {
  return privacyOptions;
}

export function getSecurityOptions() {
  return securityOptions;
}

export default {
  getSettingsSections,
  getAppearanceOptions,
  getNotificationOptions,
  getPrivacyOptions,
  getSecurityOptions,
};
