export type Route =
  | { kind: "default" }
  | { kind: "cross"; appIds: string[] }
  | { kind: "org"; orgId: string; appIds: string[] }
  | { kind: "product"; productId: string };

export function parseRoute(segments: string[] | undefined): Route {
  const s = segments ?? [];
  if (s.length === 0) return { kind: "default" };

  // /a/<app+app>
  if (s[0] === "a" && s[1]) {
    const decodedSegment = decodeURIComponent(s[1]);
    const appIds = decodedSegment.split("+").filter(Boolean);
    console.log(
      "Cross route - Raw segment:",
      s[1],
      "Decoded:",
      decodedSegment,
      "Parsed appIds:",
      appIds
    );
    return { kind: "cross", appIds };
  }

  // /org/<org>/a/<app+app>
  if (s[0] === "org" && s[1] && s[2] === "a" && s[3]) {
    const decodedSegment = decodeURIComponent(s[3]);
    const appIds = decodedSegment.split("+").filter(Boolean);
    console.log(
      "Org route - Raw segment:",
      s[3],
      "Decoded:",
      decodedSegment,
      "Parsed appIds:",
      appIds
    );
    return {
      kind: "org",
      orgId: s[1],
      appIds,
    };
  }

  // /product/<product>
  if (s[0] === "product" && s[1]) {
    return { kind: "product", productId: s[1] };
  }

  return { kind: "default" };
}

export async function fetchViewModel(route: Route) {
  switch (route.kind) {
    case "default":
      // fetch default desktop environment rows
      return {
        title: "Desktop",
        //  apps: await db.apps.default()
      };

    case "cross":
      // validate entitlements per appId
      return {
        title: "Selected apps",
        // apps: await db.apps.byIds(route.appIds),
      };

    case "org":
      // check org access, then fetch org-scoped apps subset
      // await auth.requireOrg(route.orgId);
      return {
        title: `Org ${route.orgId} - ${route.appIds}`,
        // apps: await db.apps.byOrgAndIds(route.orgId, route.appIds),
      };

    case "product":
      // fetch product landing / default apps for product
      return {
        title: `Product ${route.productId}`,
        // apps: await db.apps.byProduct(route.productId),
      };
  }
}
