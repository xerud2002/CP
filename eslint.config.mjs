import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  {
    files: [
      "src/app/comanda/**/*",
      "src/app/cookies/page.tsx",
      "src/app/dashboard/admin/page.tsx",
      "src/app/dashboard/client/comenzi/page.tsx",
      "src/app/dashboard/client/profil/page.tsx",
      "src/app/dashboard/curier/comenzi/page.tsx",
      "src/app/dashboard/curier/page.tsx",
      "src/app/dashboard/curier/verificare/page.tsx",
      "src/components/CookieConsentBanner.tsx",
      "src/components/Footer.tsx",
      "src/components/admin/DocumentVerificationContent.tsx",
      "src/components/admin/StatsContent.tsx",
      "src/components/admin/UsersTable.tsx",
      "src/components/orders/OrderChat.tsx",
      "src/hooks/client/useClientOrdersLoader.ts",
      "src/hooks/courier/useOrdersLoader.ts",
      "src/hooks/useAdminMessageThreads.ts",
      "src/hooks/useAdminMessages.ts",
    ],
    rules: {
      "react-hooks/immutability": "off",
      "react-hooks/purity": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "scripts/**",
    ],
  },
];

export default eslintConfig;
