import { CONDITION_LABELS, CONDITION_OPTIONS } from './condition-options';

export default function ConditionReportForm(props) {
  const trimmedNote = props.conditionNote.trim();
  const selectedConditionLabel = CONDITION_LABELS[props.conditionCategory];

  const conditionOptionElements = CONDITION_OPTIONS.map((option) => {
    const isSelected = props.conditionCategory === option.value;
    const inputId = `condition-${option.value}`;

    return (
      <div
        key={option.value}
        className={`condition-choice ${isSelected ? 'active' : ''}`}
      >
        <input
          id={inputId}
          name="conditionCategory"
          type="radio"
          value={option.value}
          checked={isSelected}
          onChange={() => {
            props.onCategoryChange(option.value);
          }}
        />
        <label htmlFor={inputId}>{option.label}</label>
      </div>
    );
  });

  return (
    <section className="condition-report-section">
      <h3>Report Condition Update</h3>
      <form className="condition-report-form" onSubmit={props.onSubmit}>
        <div>
          <label className="form-label" htmlFor="reporterName">Reporter name</label>
          <input
            className="form-control"
            id="reporterName"
            name="reporterName"
            type="text"
            value={props.reporterName}
            onChange={props.onReporterChange}
          />
        </div>

        <fieldset>
          <legend>Condition status</legend>
          <div className="condition-choice-group">
            {conditionOptionElements}
          </div>
        </fieldset>

        <div>
          <label className="form-label" htmlFor="conditionNote">Condition note</label>
          <textarea
            className="form-control"
            id="conditionNote"
            name="conditionNote"
            rows="4"
            value={props.conditionNote}
            onChange={props.onNoteChange}
          ></textarea>
        </div>

        <div className="condition-preview" aria-live="polite">
          <p className="condition-preview-label mb-1">Preview</p>
          <p className="mb-0">
            <strong>{selectedConditionLabel}</strong>
            {trimmedNote ? `: ${trimmedNote}` : ': add a note before saving.'}
          </p>
        </div>

        <button
          type="submit"
          className="btn btn-return condition-submit"
          disabled={props.submitStatus === 'submitting'}
        >
          {props.submitStatus === 'submitting' ? 'Saving...' : 'Save Condition Update'}
        </button>

        {props.submitStatus === 'success' && (
          <p className="text-success mb-0">Condition update saved.</p>
        )}
        {props.submitStatus === 'missing-note' && (
          <p className="text-danger mb-0">Add a condition note before saving.</p>
        )}
        {props.submitStatus === 'error' && (
          <p className="text-danger mb-0">Could not save the condition update. Please try again.</p>
        )}
      </form>
    </section>
  );
}
