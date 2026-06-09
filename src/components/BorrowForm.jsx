import { useState } from 'react';
import { getDatabase, ref, push } from 'firebase/database';

export default function BorrowForm() {
  const [formData, setFormData] = useState({
    applicantName: '',
    groupName: '',
    itemName: '',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const [submitStatus, setSubmitStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => {
      return {
        ...prevData,
        [name]: value,
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitStatus('submitting');

    const db = getDatabase();
    const requestsRef = ref(db, 'borrowRequests');
    push(requestsRef, formData)
      .then(() => {
        setSubmitStatus('success');
      })
      .catch(() => {
        setSubmitStatus('error');
      });
  };

  const handleReset = () => {
    setSubmitStatus('idle');
    setFormData({
      applicantName: '',
      groupName: '',
      itemName: '',
      startDate: '',
      endDate: '',
      reason: '',
    });
  };

  if (submitStatus === 'success') {
    return (
      <div className="py-3">
        <div className="container">
          <section className="alert alert-success shadow-sm mx-auto content-card" role="alert">
            <h2 className="alert-heading h4 mb-3">Request Confirmed</h2>
            <p>
              Thank you, <strong>{formData.applicantName}</strong>. Your request for the{' '}
              <strong>{formData.itemName}</strong> has been successfully recorded.
            </p>
            <hr />
            <button className="btn btn-return mt-2" onClick={handleReset}>
              Submit Another Request
            </button>
          </section>
        </div>
      </div>
    );
  }

  if (submitStatus === 'error') {
    return (
      <div className="py-3">
        <div className="container">
          <section className="alert alert-danger shadow-sm mx-auto content-card" role="alert">
            <h2 className="alert-heading h4 mb-3">Submission Failed</h2>
            <p>There was an error submitting your request. Please try again.</p>
            <hr />
            <button className="btn btn-return mt-2" onClick={handleReset}>
              Try Again
            </button>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="py-3">
      <div className="container">
        <section className="card shadow-sm border-0 h-100 mx-auto content-card">
          <div className="card-body p-3">
            <h2 className="h5 section-heading mb-3">Request Form</h2>
            <div className="form-group">
              <form className="d-grid gap-3" onSubmit={handleSubmit}>
                <fieldset>
                  <legend>Applicant Information</legend>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="applicantName">Your Name</label>
                      <input
                        className="form-control"
                        type="text"
                        id="applicantName"
                        name="applicantName"
                        value={formData.applicantName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="groupName">Group Name (if applicable)</label>
                      <input
                        className="form-control"
                        type="text"
                        id="groupName"
                        name="groupName"
                        value={formData.groupName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </fieldset>

                <fieldset>
                  <legend>Request Information</legend>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label" htmlFor="itemName">Item Name</label>
                      <input
                        className="form-control"
                        type="text"
                        id="itemName"
                        name="itemName"
                        value={formData.itemName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="startDate">Borrow Start Date</label>
                      <input
                        className="form-control"
                        type="date"
                        id="startDate"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="endDate">Borrow End Date</label>
                      <input
                        className="form-control"
                        type="date"
                        id="endDate"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="reason">Reason for Borrowing</label>
                      <textarea
                        className="form-control detailed"
                        id="reason"
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        rows="4"
                        required
                      ></textarea>
                    </div>
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="btn btn-return form-submit"
                  disabled={submitStatus === 'submitting'}
                >
                  {submitStatus === 'submitting' ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
