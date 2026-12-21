"use client";

import {
  Alert,
  BackButtonGroup,
  Button,
  ErrorListItem,
  FlowFormRenderer,
  FlowReviewPage,
  NextButtonGroup,
  ReservedGroupIds,
  formHasReviewPage,
  useFormFlow,
  type PublicFormRecord,
} from "@gcforms/form-components";
import type { FormEvent, KeyboardEvent } from "react";
import type { useFormAdapter } from "@gcforms/form-components/react";
import { formI18n, getErrorMessages, validateForm } from "./form-helpers";

function focusErrors() {
  requestAnimationFrame(() => document.getElementById("form-errors")?.focus());
}

export function FormPages({
  formRecord,
  adapter,
  onSubmit,
}: {
  formRecord: PublicFormRecord;
  adapter: ReturnType<typeof useFormAdapter>;
  onSubmit: () => void;
}) {
  const {
    currentGroup, getGroupTitle, groups, handleNextAction, hasNextAction, setGroup, visibleElementIds,
  } = useFormFlow();
  const { values, errors } = adapter;
  const currentErrors = formRecord.form.layout.flatMap((id) => {
    const element = formRecord.form.elements.find((item) => item.id === id);
    return element &&
      getErrorMessages(errors[element.id]).length > 0 &&
      (currentGroup === ReservedGroupIds.REVIEW || !visibleElementIds || visibleElementIds.has(String(element.id))) &&
      (!Object.keys(groups).length ||
        currentGroup === ReservedGroupIds.REVIEW ||
        (currentGroup && groups[currentGroup]?.elements.includes(String(element.id))))
      ? [element]
      : [];
  });

  function validateCurrentGroup() {
    if (!currentGroup) {
      throw new Error("Cannot validate without a current form group");
    }
    const validation = validateForm(formRecord, values, currentGroup);
    return adapter.validate(validation.errors, (name) =>
      validation.visibleElementIds.has(name.split(".")[0]),
    );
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
    if (
      !currentGroup ||
      currentGroup === ReservedGroupIds.REVIEW ||
      currentGroup === ReservedGroupIds.END ||
      !hasNextAction(currentGroup) ||
      !formHasReviewPage(formRecord)
    ) {
      event.preventDefault();
      const validation = validateForm(formRecord, values);
      const allErrors = adapter.validate(validation.errors, (name) =>
        validation.visibleElementIds.has(name.split(".")[0]),
      );
      if (Object.keys(allErrors).length > 0) {
        const firstGroup = Object.entries(groups).find(([, group]) =>
          group.elements.some((id) => allErrors[id]),
        );
        if (firstGroup) setGroup(firstGroup[0]);
        focusErrors();
      } else {
        onSubmit();
      }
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
    <form noValidate onKeyDown={handleKeyDown} onSubmit={handleFormSubmit}>
      {currentErrors.length > 0 && (
        <Alert
          type="ERROR"
          validation
          tabIndex={-1}
          id="form-errors"
          heading={formI18n.t("input-validation.heading", { ns: "common" })}
        >
          <ol>
            {currentErrors.map((element) => (
              <ErrorListItem
                key={element.id}
                errorKey={String(element.id)}
                value={`${element.properties.titleEn}: ${getErrorMessages(errors[element.id]).join("; ")}`}
              />
            ))}
          </ol>
        </Alert>
      )}
      {currentGroup === ReservedGroupIds.REVIEW ? (
        <FlowReviewPage
          language="en"
          onEdit={setGroup}
          startSectionTitle={formI18n.t("logic.start", { ns: "common" })}
        />
      ) : (
        <>
          {getGroupTitle(currentGroup, "en") && (
            <h2 tabIndex={-1}>{getGroupTitle(currentGroup, "en")}</h2>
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
  );
}
