import type { PublicFormRecord } from "@gcforms/form-components";
import template from "../templates/get-support-2025-08-10.json";

const elements = template.elements.map((element) => {
  const type = element.type;
  if (
    type !== "textField" &&
    type !== "textArea" &&
    type !== "radio" &&
    type !== "richText"
  ) {
    throw new Error(`Unsupported template element type: ${type}`);
  }

  const validation = element.properties.validation;
  const validationType =
    validation && "type" in validation ? validation.type : undefined;
  if (validationType !== undefined && validationType !== "email") {
    throw new Error(`Unsupported template validation type: ${validationType}`);
  }

  return {
    ...element,
    type,
    properties: {
      ...element.properties,
      validation: validation
        ? {
            ...validation,
            type: validationType === "email" ? ("email" as const) : undefined,
          }
        : undefined,
    },
  } as const;
});

export const formRecord = {
  id: "get-support",
  isPublished: true,
  securityAttribute: "Unclassified",
  form: { ...template, elements },
} satisfies PublicFormRecord;
