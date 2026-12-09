"use client";

import { useEffect, useRef } from "react";

import type { RegistrationWidgetInput } from "./types";

import { LoadingWidget } from "../../../../../common/core/components/generic/loading-widget";
import { constants } from "./constants";
import { getInputNode } from "./utils";

export function RegistrationWidget({ domain, flow }: RegistrationWidgetInput) {
  const formRef = useRef<HTMLFormElement>(null);

  const nodes = {
    csrf: getInputNode(flow, constants.nodes.csrf),
    provider: getInputNode(flow, constants.nodes.provider),
  };

  useEffect(() => {
    formRef.current?.submit();
  }, []);

  return (
    <>
      <LoadingWidget color="ra-pink" />
      <form action={flow.ui.action} method={flow.ui.method} ref={formRef}>
        <input
          name={constants.nodes.csrf}
          type="hidden"
          value={nodes.csrf.attributes.value as string}
        />
        {domain && (
          <input name={constants.nodes.domain} type="hidden" value={domain} />
        )}
        <input name={constants.nodes.prompt} type="hidden" value="login" />
        <input
          name={constants.nodes.provider}
          type="hidden"
          value={nodes.provider.attributes.value as string}
        />
      </form>
    </>
  );
}
