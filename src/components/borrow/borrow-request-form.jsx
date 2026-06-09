import ApplicantInformationFields from './applicant-information-fields';
import RequestInformationFields from './request-information-fields';

export default function BorrowRequestForm(props) {
  return (
    <div className="py-3">
      <div className="container">
        <section className="card shadow-sm border-0 h-100 mx-auto content-card">
          <div className="card-body p-3">
            <h2 className="h5 section-heading mb-3">Request Form</h2>
            <div className="form-group">
              <form className="d-grid gap-3" onSubmit={props.onSubmit}>
                <ApplicantInformationFields
                  formData={props.formData}
                  onChange={props.onChange}
                />

                <RequestInformationFields
                  formData={props.formData}
                  onChange={props.onChange}
                />

                <button
                  type="submit"
                  className="btn btn-return form-submit"
                  disabled={props.submitStatus === 'submitting'}
                >
                  {props.submitStatus === 'submitting' ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
