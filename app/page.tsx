import ExampleForm from "./example-form";
import { formRecord } from "./form-record";

export default function Home() {
  return (
    <main
      id="main-content"
      className="gcds-page min-h-96 flex-1 py-600"
      tabIndex={-1}
    >
      <div id="page-container">
        <h1>{formRecord.form.titleEn}</h1>
        <div className="gc-richText">
          <p>
            This is an example form. Do not enter personal or protected information;
            responses are not sent anywhere.
          </p>
          <ExampleForm formRecord={formRecord} />
        </div>
      </div>
    </main>
  );
}
