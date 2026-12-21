"use client";

import {
  FormAdapterProvider,
  FormFlowProvider,
  FormTranslationProvider,
  getFormInitialValues,
  type FormValues,
  type PublicFormRecord,
} from "@gcforms/form-components";
import { useFormAdapter } from "@gcforms/form-components/react";
import { useState } from "react";
import { formI18n } from "./form-helpers";
import { FormPages } from "./form-pages";

export default function ExampleForm({ formRecord }: { formRecord: PublicFormRecord }) {
  const [session, setSession] = useState({ formRecord, generation: 0 });
  if (session.formRecord !== formRecord) {
    setSession({ formRecord, generation: session.generation + 1 });
  }
  return <FormSession key={session.generation} formRecord={formRecord} />;
}

function FormSession({ formRecord }: { formRecord: PublicFormRecord }) {
  const [submitted, setSubmitted] = useState(false);
  const adapter = useFormAdapter(() => getFormInitialValues(formRecord, "en"));

  if (submitted) {
    return (
      <>
        <p role="status">
          Example complete. No response was sent to a server.
        </p>
        <h2>Submitted response (JSON)</h2>
        <pre className="overflow-x-auto">
          <code>{JSON.stringify(adapter.values, null, 2)}</code>
        </pre>
      </>
    );
  }

  return (
    <FormTranslationProvider i18n={formI18n}>
      <FormAdapterProvider useField={adapter.useField}>
        <FormFlowProvider
          formRecord={formRecord}
          // The flow provider accepts rich responses at runtime despite its narrower type.
          values={adapter.values as FormValues}
        >
          <FormPages formRecord={formRecord} adapter={adapter} onSubmit={() => setSubmitted(true)} />
        </FormFlowProvider>
      </FormAdapterProvider>
    </FormTranslationProvider>
  );
}
