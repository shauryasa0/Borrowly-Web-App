export default function RequestInformationFields(props) {
  return (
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
            value={props.formData.itemName}
            onChange={props.onChange}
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
            value={props.formData.startDate}
            onChange={props.onChange}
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
            value={props.formData.endDate}
            onChange={props.onChange}
            required
          />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="reason">Reason for Borrowing</label>
          <textarea
            className="form-control detailed"
            id="reason"
            name="reason"
            value={props.formData.reason}
            onChange={props.onChange}
            rows="4"
            required
          ></textarea>
        </div>
      </div>
    </fieldset>
  );
}
