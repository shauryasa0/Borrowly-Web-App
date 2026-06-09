export default function BorrowErrorAlert(props) {
  return (
    <div className="py-3">
      <div className="container">
        <section className="alert alert-danger shadow-sm mx-auto content-card" role="alert">
          <h2 className="alert-heading h4 mb-3">Submission Failed</h2>
          <p>There was an error submitting your request. Please try again.</p>
          <hr />
          <button className="btn btn-return mt-2" onClick={props.onReset}>
            Try Again
          </button>
        </section>
      </div>
    </div>
  );
}
