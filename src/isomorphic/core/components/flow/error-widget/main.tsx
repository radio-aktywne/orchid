"use client";

import { msg } from "@lingui/core/macro";
import { EmptyState, useMantineTheme } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { ErrorWidgetInput } from "./types";

import { useLocalization } from "../../../../localization/hooks/use-localization";

export function ErrorWidget({ error }: ErrorWidgetInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const message = error?.error?.message as string | undefined;

  return (
    <>
      <PageHeader title={localization.localize(msg({ message: "Account" }))} />
      <Panel
        color={theme.other.colors.error}
        title={localization.localize(msg({ message: "Error" }))}
      >
        <EmptyState
          description={message}
          title={
            error
              ? localization.localize(
                  msg({ message: "Error in identity flow" }),
                )
              : localization.localize(
                  msg({ message: "Error details not found" }),
                )
          }
        />
      </Panel>
    </>
  );
}
