"use client";

import { createInstance } from "i18next";
import {
  Button,
  FormElementTypes,
  FormTranslationProvider,
  formComponentResources,
  type PublicFormRecord,
} from "@gcforms/form-components";
import { FormikGeneratedForm } from "@gcforms/form-components/formik";
import { useState } from "react";

const formI18n = createInstance();
void formI18n.init({
  defaultNS: "common",
  fallbackLng: "en",
  initAsync: false,
  lng: "en",
  ns: ["common", "confirmation", "form-closed", "form-builder", "review"],
  resources: formComponentResources,
});

const formRecord = {
  id: "example-form",
  isPublished: true,
  securityAttribute: "Unclassified",
  form: {
    titleEn: "Example form",
    titleFr: "Exemple de formulaire",
    layout: [1],
    elements: [
      {
        id: 1,
        type: FormElementTypes.textField,
        properties: {
          titleEn: "What is your name?",
          titleFr: "Quel est votre nom ?",
          validation: { required: true },
        },
      },
    ],
  },
} satisfies PublicFormRecord;

export default function ExampleForm() {
  const [submittedName, setSubmittedName] = useState("");

  return (
    <FormTranslationProvider i18n={formI18n}>
      <FormikGeneratedForm
        formRecord={formRecord}
        language="en"
        onSubmit={(values) => setSubmittedName(String(values["1"] ?? ""))}
        submit={
          <Button type="submit" theme="primary">
            Submit
          </Button>
        }
      />
      {submittedName && (
        <p role="status">
          Example submitted for {submittedName}. No response was sent to a
          server.
        </p>
      )}
    </FormTranslationProvider>
  );
}
