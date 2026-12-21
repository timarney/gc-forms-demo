import { validateOnSubmit } from "@gcforms/core";
import {
  formComponentResources,
  getFormInitialValues,
} from "@gcforms/form-components";
import { createInstance } from "i18next";
import { formRecord } from "./form-record";

export const formI18n = createInstance();
void formI18n.init({
  defaultNS: "common",
  fallbackLng: "en",
  initAsync: false,
  lng: "en",
  ns: ["common", "confirmation", "form-closed", "form-builder", "review"],
  resources: {
    ...formComponentResources,
    en: {
      ...formComponentResources.en,
      common: {
        ...formComponentResources.en.common,
        "input-validation": {
          ...formComponentResources.en.common["input-validation"],
          required: "Enter a response.",
          email: "Enter a valid email address.",
          "too-many-characters": "The response is too long.",
          "mismatched-type": "Enter a valid response.",
        },
      },
    },
  },
});

export const initialValues: Record<string, string> = Object.fromEntries(
  Object.entries(getFormInitialValues(formRecord, "en")).map(([id, value]) => {
    if (typeof value !== "string") {
      throw new Error(`Unsupported initial value for field ${id}`);
    }
    return [id, value];
  }),
);

export function validateForm(
  values: Record<string, string>,
  currentGroup = "",
) {
  const errors = validateOnSubmit(
    { ...values, currentGroup },
    {
      formRecord,
      t: (key, options) => formI18n.t(key, options),
    },
  );

  return Object.fromEntries(
    Object.entries(errors).map(([id, error]) => {
      if (typeof error !== "string") {
        throw new Error(`Unsupported validation error for field ${id}`);
      }
      return [id, error];
    }),
  );
}
