import { validateVisibleElements } from "@gcforms/core";
import {
  formComponentResources,
  type PublicFormRecord,
  type Responses,
} from "@gcforms/form-components";
import { createInstance } from "i18next";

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
        formElements: {
          characterCount: {
            remaining_one: "{{count}} character remaining",
            remaining_other: "{{count}} characters remaining",
            exceeded_one: "{{count}} character over the limit",
            exceeded_other: "{{count}} characters over the limit",
          },
          wordCount: {
            remaining_one: "{{count}} word remaining",
            remaining_other: "{{count}} words remaining",
            exceeded_one: "{{count}} word over the limit",
            exceeded_other: "{{count}} words over the limit",
          },
        },
        "input-validation": {
          ...formComponentResources.en.common["input-validation"],
          heading: "Please correct the errors on the page",
          required: "Enter a response.",
          email: "Enter a valid email address.",
          "too-many-characters": "The response is too long.",
          "mismatched-type": "Enter a valid response.",
          "file-type-invalid": "Choose a supported file type.",
          "file-size-too-large": "The file is too large.",
          bytes: "bytes",
          KB: "KB",
          MB: "MB",
          "file-upload": {
            "file-size-too-large": {
              message: "{{fileName}} must be smaller than {{maxSizeInMb}} MB.",
            },
            mime: { message: "{{fileName}} is not a supported file type." },
          },
        },
        starRating: {
          ...formComponentResources.en.common.starRating,
          starLabel_one: "{{count}} star",
          starLabel_other: "{{count}} stars",
        },
      },
      review: {
        ...formComponentResources.en.review,
        "input-validation": { bytes: "bytes", KB: "KB", MB: "MB" },
      },
    },
    fr: {
      ...formComponentResources.fr,
      common: {
        ...formComponentResources.fr.common,
        formElements: {
          characterCount: {
            remaining_one: "{{count}} caractère restant",
            remaining_other: "{{count}} caractères restants",
            exceeded_one: "{{count}} caractère au-dessus de la limite",
            exceeded_other: "{{count}} caractères au-dessus de la limite",
          },
          wordCount: {
            remaining_one: "{{count}} mot restant",
            remaining_other: "{{count}} mots restants",
            exceeded_one: "{{count}} mot au-dessus de la limite",
            exceeded_other: "{{count}} mots au-dessus de la limite",
          },
        },
      },
    },
  },
});

function isValidationError(value: unknown): boolean {
  if (typeof value === "string" || value === null) return true;
  if (Array.isArray(value)) return value.every(isValidationError);
  if (value !== null && typeof value === "object") {
    return Object.values(value).every(isValidationError);
  }
  return false;
}

export function getErrorMessages(error: unknown): string[] {
  if (typeof error === "string") return [error];
  if (Array.isArray(error)) return error.flatMap(getErrorMessages);
  if (error !== null && typeof error === "object") {
    return Object.values(error).flatMap(getErrorMessages);
  }
  return [];
}

export function validateForm(formRecord: PublicFormRecord, values: Responses, currentGroup = "") {
  const { errors, visibility } = validateVisibleElements(
    { ...values, currentGroup },
    {
      // The core package's bundled types omit a validation type present in @gcforms/types.
      formRecord: formRecord as Parameters<typeof validateVisibleElements>[1]["formRecord"],
      t: (key, options) => formI18n.t(key, options),
    },
  );

  if (!isValidationError(errors)) {
    throw new Error("GC Forms returned an unsupported validation error");
  }
  return { errors, visibleElementIds: visibility };
}
