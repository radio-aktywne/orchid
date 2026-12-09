"use client";

import { msg } from "@lingui/core/macro";
import { Button, EmptyState } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { LogoutSuccessWidgetInput } from "./types";

import { useLocalization } from "../../../../localization/hooks/use-localization";

export function LogoutSuccessWidget({ urls }: LogoutSuccessWidgetInput) {
  const { localization } = useLocalization();

  return (
    <>
      <PageHeader title={localization.localize(msg({ message: "Account" }))} />
      <Panel
        color="ra-pink"
        title={localization.localize(
          msg({ context: "noun", message: "Logout" }),
        )}
      >
        <EmptyState
          description={localization.localize(
            msg({ message: "See you! You can close this window." }),
          )}
          title={localization.localize(msg({ message: "Logged out" }))}
        >
          <EmptyState.Actions>
            <Button component="a" href={urls.sunflower} variant="outline">
              {localization.localize(msg({ message: "Log in again" }))}
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      </Panel>
    </>
  );
}
