import { headers } from "next/headers";

import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { Page } from "../../../../common/core/components/generic/page";
import { createErrorUrl } from "../../../../common/core/lib/flow/create-error-url";
import { SettingsWidget } from "../../../../isomorphic/core/components/flow/settings-widget";
import { localizedRedirect } from "../../../../server/routing/lib/localized-redirect";
import { state } from "../../../../server/state/vars/state";

export async function SettingsPageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const { flow: id } = queryParameters;

  if (!id) return await localizedRedirect({ href: createErrorUrl().url });

  const { flow } = await (async () => {
    const { data, error } = await state.current.apis.falcon.getSettingsFlow({
      headers: {
        Accept: "application/json",
        Cookie: (await headers()).get("Cookie") ?? undefined,
      },
      query: {
        id: id,
      },
    });

    if (error) return await localizedRedirect({ href: createErrorUrl().url });

    return { flow: data };
  })();

  return (
    <Page>
      <SettingsWidget flow={flow} />
    </Page>
  );
}
