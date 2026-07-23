import { FlagBuilder } from "./flag_builder";

export type ConfigFlags = {
  enableI18n: boolean;
  disableLauncherUpdates: boolean;
};

enum RuntimeFlags {
  ENABLE_I18N = "--enable-i18n",
  DISABLE_LAUNCHER_UPDATES = "--disable-launcher-updates",
}

const isDevelopment = process.env.NODE_ENV === "development";

const DEVELOPMENT_CONFIG_FLAG_OVERRIDES: Partial<ConfigFlags> = {
  enableI18n: true,
  disableLauncherUpdates: true,
};

export function getConfigFlags(): ConfigFlags {
  const baseFlags = new FlagBuilder()
    .addBooleanFlag("enableI18n", process.env.ENABLE_I18N, true)
    .addBooleanFlag("disableLauncherUpdates", process.env.DISABLE_LAUNCHER_UPDATES, false)
    .withOverride("enableI18n", RuntimeFlags.ENABLE_I18N)
    .withOverride("disableLauncherUpdates", RuntimeFlags.DISABLE_LAUNCHER_UPDATES)
    .build() as ConfigFlags;

  if (isDevelopment) {
    return {
      ...baseFlags,
      ...DEVELOPMENT_CONFIG_FLAG_OVERRIDES,
    };
  }

  return baseFlags;
}
