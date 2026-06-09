export default function BorrowSuccessAlert(props) {
  return (
    <div className="py-3">
      <div className="container">
        <section className="alert alert-success shadow-sm mx-auto content-card" role="alert">
          <h2 className="alert-heading h4 mb-3">Request Confirmed</h2>
          <p>
            Thank you, <strong>{props.formData.applicantName}</strong>. Your request for the{' '}
            <strong>{props.formData.itemName}</strong> has been successfully recorded.
          </p>
          <hr />
          <button className="btn btn-return mt-2" onClick={props.onReset}>
            Submit Another Request
          </button>
        </section>
      </div>
    </div>
  );
}
