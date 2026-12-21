import type { PublicFormRecord } from "@gcforms/form-components";
import template from "../templates/form.json";

export const formRecord = {
  id: "example",
  isPublished: true,
  securityAttribute: "Unclassified",
  // GC Forms exports can omit rich-text titles required by the component types.
  form: template as PublicFormRecord["form"],
} satisfies PublicFormRecord;
