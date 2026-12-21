import assert from "node:assert/strict";
import test from "node:test";
import { getErrorMessages, validateForm } from "../app/form-helpers.ts";

test("preserves GC Forms address errors with valid and invalid subfields", () => {
  const formRecord = {
    id: "example",
    isPublished: true,
    securityAttribute: "Unclassified",
    form: {
      titleEn: "Example",
      titleFr: "Exemple",
      layout: [1],
      elements: [{
        id: 1,
        type: "addressComplete",
        properties: {
          titleEn: "Address",
          titleFr: "Adresse",
          validation: { required: true },
          addressComponents: { splitAddress: true, canadianOnly: true },
        },
      }],
    },
  };
  const values = {
    1: JSON.stringify({ streetAddress: "123 Test", city: "", province: "ON", postalCode: "" }),
  };
  const { errors } = validateForm(formRecord, values);

  assert.equal(errors[1].fields.streetAddress, null);
  assert.equal(errors[1].fields.city, "Enter a response.");
  assert.deepEqual(getErrorMessages(errors[1]), ["Enter a response.", "Enter a response."]);
});

test("reports only visible fields from the active group or the full form", () => {
  const formRecord = {
    id: "visibility",
    isPublished: true,
    securityAttribute: "Unclassified",
    form: {
      titleEn: "Example",
      titleFr: "Exemple",
      layout: [1, 2, 3],
      groups: {
        start: { elements: ["1", "3"], nextAction: "end" },
        skipped: { elements: ["2"], nextAction: "end" },
      },
      elements: [
        {
          id: 1,
          type: "radio",
          properties: {
            titleEn: "Choice",
            titleFr: "Choix",
            choices: [{ en: "Yes", fr: "Oui" }, { en: "No", fr: "Non" }],
          },
        },
        {
          id: 2,
          type: "textField",
          properties: { titleEn: "Skipped", titleFr: "Ignoré", validation: { required: true } },
        },
        {
          id: 3,
          type: "textField",
          properties: {
            titleEn: "Conditional",
            titleFr: "Conditionnel",
            conditionalRules: [{ choiceId: "1.0" }],
            validation: { required: true },
          },
        },
      ],
    },
  };

  const hidden = validateForm(formRecord, { 1: "No", 2: "", 3: "" });
  assert.deepEqual([...hidden.visibleElementIds.keys()], ["1"]);
  assert.deepEqual(hidden.errors, {});

  const shown = validateForm(formRecord, { 1: "Yes", 2: "", 3: "" }, "start");
  assert.deepEqual([...shown.visibleElementIds.keys()], ["1", "3"]);
  assert.deepEqual(shown.errors, { 3: "Enter a response." });
});
