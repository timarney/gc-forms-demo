"use client";

import {
  FormFlowProvider,
  FormTranslationProvider,
} from "@gcforms/form-components";
import { Formik } from "formik";
import { useState } from "react";
import { formI18n, initialValues, validateForm } from "./form-helpers";
import { FormPages } from "./form-pages";
import { formRecord } from "./form-record";

export default function ExampleForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <p role="status">
        Example complete. No response was sent to a server.
      </p>
    );
  }

  return (
    <FormTranslationProvider i18n={formI18n}>
      <Formik
        initialValues={initialValues}
        validate={(values) => validateForm(values)}
        validateOnBlur={false}
        validateOnChange={false}
        onSubmit={() => setSubmitted(true)}
      >
        {({ values }) => (
          <FormFlowProvider formRecord={formRecord} values={values}>
            <FormPages />
          </FormFlowProvider>
        )}
      </Formik>
    </FormTranslationProvider>
  );
}
