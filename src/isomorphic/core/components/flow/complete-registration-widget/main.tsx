"use client";

import { msg } from "@lingui/core/macro";
import {
  Button,
  Container,
  Group,
  Select,
  Stack,
  TextInput,
} from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { CompleteRegistrationWidgetInput } from "./types";

import { getSupportedLocale } from "../../../../../common/localization/lib/get-supported-locale";
import { useLocalization } from "../../../../localization/hooks/use-localization";
import { constants } from "./constants";
import { getInputNode } from "./utils";

export function CompleteRegistrationWidget({
  domain,
  flow,
}: CompleteRegistrationWidgetInput) {
  const { localization } = useLocalization();

  const nodes = {
    csrf: getInputNode(flow, constants.nodes.csrf),
    displayName: getInputNode(flow, constants.nodes.displayName),
    preferredLocale: getInputNode(flow, constants.nodes.preferredLocale),
    profilePictureUrl: getInputNode(flow, constants.nodes.profilePictureUrl),
    provider: getInputNode(flow, constants.nodes.provider),
  };

  return (
    <>
      <PageHeader title={localization.localize(msg({ message: "Account" }))} />
      <Panel
        action={flow.ui.action}
        color="ra-pink"
        component="form"
        footer={
          <Group justify="flex-end">
            <Button
              name={constants.nodes.provider}
              type="submit"
              value={nodes.provider.attributes.value as string}
            >
              {localization.localize(msg({ message: "Continue" }))}
            </Button>
          </Group>
        }
        method={flow.ui.method}
        title={localization.localize(msg({ message: "Profile" }))}
      >
        <Container my="auto" py="md" size="xs" w="100%">
          <Stack>
            <input
              name={constants.nodes.csrf}
              type="hidden"
              value={nodes.csrf.attributes.value as string}
            />
            {domain && (
              <input
                name={constants.nodes.domain}
                type="hidden"
                value={domain}
              />
            )}
            <input name={constants.nodes.prompt} type="hidden" value="login" />
            <TextInput
              defaultValue={nodes.displayName.attributes.value as string}
              label={localization.localize(msg({ message: "Display name" }))}
              name={constants.nodes.displayName}
              placeholder={localization.localize(
                msg({ message: "Enter display name" }),
              )}
              required={nodes.displayName.attributes.required}
              type={nodes.displayName.attributes.type}
            />
            <Select
              data={[
                { label: "English", value: "en" },
                { label: "Polski", value: "pl" },
              ]}
              defaultValue={
                nodes.preferredLocale.attributes.value
                  ? getSupportedLocale({
                      fallback: localization.locale,
                      locales: [
                        nodes.preferredLocale.attributes.value as string,
                      ],
                    }).locale
                  : undefined
              }
              label={localization.localize(
                msg({ message: "Preferred locale" }),
              )}
              name={constants.nodes.preferredLocale}
              placeholder={localization.localize(
                msg({ message: "Select preferred locale" }),
              )}
              required={nodes.preferredLocale.attributes.required}
            />
            <TextInput
              autoComplete={nodes.profilePictureUrl.attributes.autocomplete}
              defaultValue={nodes.profilePictureUrl.attributes.value as string}
              label={localization.localize(
                msg({ message: "Profile picture URL" }),
              )}
              name={constants.nodes.profilePictureUrl}
              placeholder={localization.localize(
                msg({ message: "Enter profile picture URL" }),
              )}
              required={nodes.profilePictureUrl.attributes.required}
              type={nodes.profilePictureUrl.attributes.type}
            />
          </Stack>
        </Container>
      </Panel>
    </>
  );
}
