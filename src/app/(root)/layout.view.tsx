import type { LayoutViewInput } from "../types";
import type { Schemas } from "./schemas";
import type { Keys } from "./types";

import { PageLayout } from "../../common/core/components/generic/page-layout";
import { BrandWidget } from "../../isomorphic/core/components/generic/brand-widget";
import { IdentityWidget } from "../../isomorphic/identity/components/identity-widget";
import { state } from "../../server/state/vars/state";

export async function RootLayoutView({
  children,
}: LayoutViewInput<typeof Schemas.Path, Keys.Slots>) {
  return (
    <PageLayout
      brand={<BrandWidget />}
      navigation={
        <IdentityWidget
          urls={{ sunflower: state.current.config.urls.sunflower }}
        />
      }
    >
      {children}
    </PageLayout>
  );
}
