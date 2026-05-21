import type { App } from "obsidian";
import type { WebdavConfig } from "./baseTypes";
import { cloneDeep } from "lodash";

const WEBDAV_USERNAME_SECRET_ID = "webdav-username";
const WEBDAV_PASSWORD_SECRET_ID = "webdav-password";

const hasSecretStorage = (app: App): boolean => {
  return !!app.secretStorage;
};

export const saveWebdavSecrets = (app: App, username: string, password: string) => {
  if (!hasSecretStorage(app)) {
    throw new Error("Obsidian SecretStorage is not available. Please upgrade Obsidian.");
  }

  app.secretStorage.setSecret(WEBDAV_USERNAME_SECRET_ID, username);
  app.secretStorage.setSecret(WEBDAV_PASSWORD_SECRET_ID, password);
};

export const getWebdavUsername = (app: App): string => {
  if (!hasSecretStorage(app)) {
    return "";
  }

  return app.secretStorage.getSecret(WEBDAV_USERNAME_SECRET_ID) ?? "";
};

export const getWebdavPassword = (app: App): string => {
  if (!hasSecretStorage(app)) {
    return "";
  }

  return app.secretStorage.getSecret(WEBDAV_PASSWORD_SECRET_ID) ?? "";
};

export const hydrateWebdavConfig = (app: App, webdavConfig: WebdavConfig): WebdavConfig => {
  const hydrated = cloneDeep(webdavConfig);

  hydrated.username = getWebdavUsername(app);
  hydrated.password = getWebdavPassword(app);

  return hydrated;
};

export const migrateLegacyWebdavSecrets = (
  app: App,
  webdavConfig: WebdavConfig
): boolean => {
  let changed = false;

  if (!hasSecretStorage(app)) {
    return false;
  }

  if (webdavConfig.username) {
    app.secretStorage.setSecret(WEBDAV_USERNAME_SECRET_ID, webdavConfig.username);
    webdavConfig.username = "";
    changed = true;
  }

  if (webdavConfig.password) {
    app.secretStorage.setSecret(WEBDAV_PASSWORD_SECRET_ID, webdavConfig.password);
    webdavConfig.password = "";
    changed = true;
  }

  return changed;
};