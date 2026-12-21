import ExampleForm from "./example-form";

export default function Home() {
  return (
    <main
      id="main-content"
      className="gcds-page min-h-96 flex-1 py-600"
      tabIndex={-1}
    >
      <div id="page-container">
        <h1>Government of Canada form</h1>
        <div className="gc-richText">
          <p>
            This starter is configured with GC Forms form components and the
            Government of Canada Design System.
          </p>
          <h2>Example form</h2>
          <ExampleForm />
        </div>
      </div>
    </main>
  );
}
