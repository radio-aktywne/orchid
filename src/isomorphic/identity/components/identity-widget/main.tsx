"use client";

import { msg } from "@lingui/core/macro";
import { Menu } from "@mantine/core";
import { NavMenu } from "@radio-aktywne/ui";
import { TbLayoutGrid, TbLogout } from "react-icons/tb";

import type { IdentityWidgetInput } from "./types";

import { createUrl } from "../../../../common/generic/lib/create-url";
import { localizeHref } from "../../../../common/routing/lib/localize-href";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { useLocaleRoutes } from "../../../routing/hooks/use-locale-routes";
import { useIdentity } from "../../hooks/use-identity";

export function IdentityWidget({ urls }: IdentityWidgetInput) {
  const { identity } = useIdentity();
  const { localization } = useLocalization();
  const { localeRoutes } = useLocaleRoutes();

  if (identity.user === null) return null;

  const { url: appsUrl } = createUrl({
    host: urls.sunflower.host,
    path: urls.sunflower.path,
    port: urls.sunflower.port,
    scheme: urls.sunflower.scheme,
  });

  const { href: logoutUrl } = localizeHref({
    href: "/logout/init",
    localeRoutes: localeRoutes,
  });

  return (
    <NavMenu label={identity.user.traits.names.display}>
      <Menu.Item component="a" href={appsUrl} leftSection={<TbLayoutGrid />}>
        {localization.localize(msg({ message: "All apps" }))}
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item component="a" href={logoutUrl} leftSection={<TbLogout />}>
        {localization.localize(msg({ message: "Logout" }))}
      </Menu.Item>
    </NavMenu>
  );
}
