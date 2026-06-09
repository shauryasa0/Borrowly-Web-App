export default function ApplicantInformationFields(props) {
  return (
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
            value={props.formData.applicantName}
            onChange={props.onChange}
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
            value={props.formData.groupName}
            onChange={props.onChange}
          />
        </div>
      </div>
    </fieldset>
  );
}
