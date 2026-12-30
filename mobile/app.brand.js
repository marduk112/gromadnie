/**
 * OURS: what this deployment's build changes in upstream's app.json, applied by app.config.js.
 * app.json itself stays theirs (next-app/lib/__tests__/appLinks.test.ts reads it). Without
 * `EXPO_PUBLIC_THETA_BRAND_NAME` (set in mobile/.env) the config comes through untouched.
 *
 * Their services are taken out, not renamed: the Expo project (builds, updates, push), Firebase
 * (google-services.json) and Sentry. Each comes back when we have our own.
 */
const APP_ID = "pl.gromadnie.app";

/** The system's permission questions, by the plugin option that carries each. */
const ASKS = (name) => ({
  photosPermission: `${name} korzysta ze zdjęć, gdy chcesz wysłać zdjęcie lub film.`,
  cameraPermission: `${name} korzysta z aparatu podczas rozmów wideo i gdy robisz zdjęcie, aby je wysłać.`,
  microphonePermission: `${name} korzysta z mikrofonu podczas rozmów oraz gdy nagrywasz wiadomość lub film.`,
  calendarPermission: `${name} dodaje wydarzenie do Twojego kalendarza, gdy o to poprosisz.`,
  writeOnlyCalendarPermission: `${name} dodaje wydarzenie do Twojego kalendarza, gdy o to poprosisz.`,
  remindersPermission: `${name} korzysta z przypomnień tylko wtedy, gdy o to poprosisz.`,
});

module.exports = function brand(config, env = process.env) {
  const name = env.EXPO_PUBLIC_THETA_BRAND_NAME;
  if (!name || name === "Theta") return config;
  // `.invalid` reaches nobody (RFC 2606): a build for people passes its own address.
  const site = (env.EXPO_PUBLIC_THETA_URL || "https://gromadnie.invalid").replace(/\/$/, "");
  const host = new URL(site).host;
  const asks = ASKS(name);

  const plugins = (config.plugins ?? [])
    .filter((p) => (Array.isArray(p) ? p[0] : p) !== "@sentry/react-native")
    .map((p) => {
      if (p === "./plugins/withAssetStatements.js") return [p, { site }];
      if (!Array.isArray(p)) return p;
      const [plugin, options] = p;
      const ours = Object.entries(options ?? {}).map(([key, value]) => [key, typeof value === "string" && asks[key] ? asks[key] : value]);
      return [plugin, Object.fromEntries(ours)];
    });

  // Built with Xcode 27, iOS 27 kills an app at launch without the scene life cycle (opt-in on Expo
  // SDK 57, the default from 58: drop this then).
  plugins.push(["expo-build-properties", { ios: { enableSceneSupport: true } }]);

  const { googleServicesFile, ...android } = config.android;
  const { eas, ...extra } = config.extra ?? {};
  const { owner, updates, runtimeVersion, ...rest } = config;
  return {
    ...rest,
    name,
    slug: "gromadnie",
    plugins,
    ios: {
      ...config.ios,
      bundleIdentifier: APP_ID,
      associatedDomains: [`applinks:${host}`, `webcredentials:${host}`],
      infoPlist: { ...config.ios.infoPlist, CFBundleDevelopmentRegion: "pl" },
    },
    android: {
      ...android,
      package: APP_ID,
      adaptiveIcon: { ...android.adaptiveIcon, backgroundColor: "#6e31ff" },
      intentFilters: (android.intentFilters ?? []).map((f) => ({ ...f, data: f.data.map((d) => ({ ...d, host })) })),
    },
    extra: { ...extra, thetaUrl: site },
  };
};
