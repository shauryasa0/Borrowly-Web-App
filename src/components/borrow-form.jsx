import { useState } from 'react';
import { getDatabase, ref, push } from 'firebase/database';
import BorrowErrorAlert from './borrow/borrow-error-alert';
import BorrowRequestForm from './borrow/borrow-request-form';
import BorrowSuccessAlert from './borrow/borrow-success-alert';

const EMPTY_FORM_DATA = {
  applicantName: '',
  groupName: '',
  itemName: '',
  startDate: '',
  endDate: '',
  reason: '',
};

export default function BorrowForm() {
  const [formData, setFormData] = useState(EMPTY_FORM_DATA);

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
    setFormData(EMPTY_FORM_DATA);
  };

  if (submitStatus === 'success') {
    return (
      <BorrowSuccessAlert
        formData={formData}
        onReset={handleReset}
      />
    );
  }

  if (submitStatus === 'error') {
    return <BorrowErrorAlert onReset={handleReset} />;
  }

  return (
    <BorrowRequestForm
      formData={formData}
      submitStatus={submitStatus}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
}
