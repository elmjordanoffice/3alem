import type { ConfigContext, ExpoConfig } from "expo/config";

/**
 * app.json plus what differs per deployment:
 *
 * - APP_ID: the app's identifier in the stores, used as both the iOS bundle
 *   identifier and the Android package (default "com.aalim.app"). It can be
 *   changed freely until the first store release, and never after.
 * - APP_LINK_HOST (e.g. "aalim.example.com"): so https://<host>/a/<token>
 *   opens the app; aalim://a/<token> always works.
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  const id = process.env.APP_ID?.trim();
  const host = process.env.APP_LINK_HOST?.trim();
  const base = config as ExpoConfig;
  return {
    ...base,
    ios: {
      ...base.ios,
      ...(id ? { bundleIdentifier: id } : null),
      ...(host ? { associatedDomains: [`applinks:${host}`] } : null),
    },
    android: {
      ...base.android,
      ...(id ? { package: id } : null),
      ...(host
        ? {
            intentFilters: [
              {
                action: "VIEW",
                autoVerify: true,
                data: [{ scheme: "https", host, pathPrefix: "/a/" }],
                category: ["BROWSABLE", "DEFAULT"],
              },
            ],
          }
        : null),
    },
  };
};
