"use client";

import { msg } from "@lingui/core/macro";
import {
  Avatar,
  Button,
  Container,
  Group,
  Select,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { PageHeader, Panel, Paper } from "@radio-aktywne/ui";

import type { SettingsWidgetInput } from "./types";

import { getSupportedLocale } from "../../../../../common/localization/lib/get-supported-locale";
import { useLocalization } from "../../../../localization/hooks/use-localization";
import { constants } from "./constants";
import { getInputNode } from "./utils";

export function SettingsWidget({ flow }: SettingsWidgetInput) {
  const { localization } = useLocalization();

  const nodes = {
    csrf: getInputNode(flow, constants.nodes.csrf),
    displayName: getInputNode(flow, constants.nodes.displayName),
    method: getInputNode(flow, constants.nodes.method),
    preferredLocale: getInputNode(flow, constants.nodes.preferredLocale),
    profilePictureUrl: getInputNode(flow, constants.nodes.profilePictureUrl),
  };

  const name = nodes.displayName.attributes.value as string;
  const picture = nodes.profilePictureUrl.attributes.value as
    string | undefined;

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
              name={constants.nodes.method}
              type="submit"
              value={nodes.method.attributes.value as string}
            >
              {localization.localize(msg({ message: "Save" }))}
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
            <Group gap="lg" wrap="nowrap">
              <Paper shadowColor="ra-pink" shadowSize="sm">
                <Avatar
                  alt={name}
                  color="ra-pink"
                  name={name}
                  size="xl"
                  src={picture}
                />
              </Paper>
              <Title lineClamp={2} order={4}>
                {name}
              </Title>
            </Group>
            <TextInput
              defaultValue={name}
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
              defaultValue={picture}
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
