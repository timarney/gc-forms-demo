"use client";

import {
  BackButtonGroup,
  Button,
  FlowFormRenderer,
  FlowReviewPage,
  NextButtonGroup,
  ReservedGroupIds,
  useFormFlow,
} from "@gcforms/form-components";
import {
  FormikFormAdapterProvider,
  useFormikContext,
} from "@gcforms/form-components/formik";
import type { FormEvent, KeyboardEvent } from "react";
import { formI18n, validateForm } from "./form-helpers";
import { formRecord } from "./form-record";

function focusErrors() {
  requestAnimationFrame(() => document.getElementById("form-errors")?.focus());
}

export function FormPages() {
  const { currentGroup, getGroupTitle, groups, handleNextAction, setGroup } =
    useFormFlow();
  const { values, errors, handleSubmit, setErrors } =
    useFormikContext<Record<string, string>>();
  const currentErrors = formRecord.form.elements.filter(
    (element) =>
      currentGroup &&
      groups[currentGroup]?.elements.includes(String(element.id)) &&
      errors[element.id],
  );

  function validateCurrentGroup() {
    if (!currentGroup) {
      throw new Error("Cannot validate without a current form group");
    }
    const groupErrors = validateForm(values, currentGroup);
    setErrors(groupErrors);
    return groupErrors;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (
      event.key === "Enter" &&
      event.target instanceof HTMLInputElement &&
      !["radio", "checkbox"].includes(event.target.type) &&
      currentGroup !== ReservedGroupIds.REVIEW
    ) {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    if (currentGroup === ReservedGroupIds.REVIEW) {
      handleSubmit(event);
      return;
    }
    event.preventDefault();
    if (Object.keys(validateCurrentGroup()).length > 0) {
      focusErrors();
    } else if (handleNextAction()) {
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>("form h2")?.focus(),
      );
    }
  }

  return (
    <FormikFormAdapterProvider>
      <form noValidate onKeyDown={handleKeyDown} onSubmit={handleFormSubmit}>
        {currentGroup === ReservedGroupIds.REVIEW ? (
          <FlowReviewPage
            language="en"
            onEdit={setGroup}
            startSectionTitle={formI18n.t("logic.start", { ns: "common" })}
          />
        ) : (
          <>
            <h2 tabIndex={-1}>{getGroupTitle(currentGroup, "en")}</h2>
            {currentErrors.length > 0 && (
              <div role="alert" tabIndex={-1} id="form-errors">
                <h3>There is a problem</h3>
                <ul>
                  {currentErrors.map((element) => (
                    <li key={element.id}>
                      <a
                        href={`#${element.id}${element.type === "radio" ? ".0" : ""}`}
                      >
                        {element.properties.titleEn}:{" "}
                        {String(errors[element.id])}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <FlowFormRenderer formRecord={formRecord} language="en" />
          </>
        )}
        <BackButtonGroup language="en" />
        <NextButtonGroup
          language="en"
          validate={validateCurrentGroup}
          onValidationError={focusErrors}
          fallback={
            // Remount the button so advancing to review cannot submit the form.
            <Button key="submit" type="submit" theme="primary">
              Submit
            </Button>
          }
        />
      </form>
    </FormikFormAdapterProvider>
  );
}
