import { useState } from 'react';
import { useNavigate } from 'react-router';
import { addEquipment } from '../data/firebase-service';

export default function AddItemForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    status: 'available',
    borrower: '',
    borrowDate: '',
    dueDate: '',
    condition: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => {
      return {
        ...prevData,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const newItem = await addEquipment({
        name: formData.name,
        image: formData.image || '/img/placeholder.jpg',
        status: formData.status,
        borrower: formData.borrower || null,
        borrowDate: formData.borrowDate || null,
        dueDate: formData.dueDate || null,
        condition: formData.condition || '',
        conditionHistory: [],
      });

      setIsSubmitted(true);
      
      // Redirect to the new item's detail page after 2 seconds
      setTimeout(() => {
        navigate(`/detail/${newItem.id}`);
      }, 2000);
    } catch (err) {
      setError('Failed to add item. Please try again.');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      image: '',
      status: 'available',
      borrower: '',
      borrowDate: '',
      dueDate: '',
      condition: '',
    });
    setError(null);
  };

  if (isSubmitted) {
    return (
      <div className="py-3">
        <div className="container">
          <section className="alert alert-success shadow-sm mx-auto content-card" role="alert">
            <h2 className="alert-heading h4 mb-3">Item Added Successfully</h2>
            <p>
              The item <strong>{formData.name}</strong> has been successfully added to the borrowing log.
            </p>
            <p className="mb-0 text-muted">Redirecting to item details...</p>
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
            <h2 className="h5 section-heading mb-3">Add New Item</h2>
            
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <div className="form-group">
              <form className="d-grid gap-3" onSubmit={handleSubmit}>
                <fieldset>
                  <legend>Item Information</legend>
                  
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label" htmlFor="name">Item Name *</label>
                      <input
                        className="form-control"
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g., MacBook, iPhone 18"
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label" htmlFor="image">Image URL</label>
                      <input
                        className="form-control"
                        type="url"
                        id="image"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="e.g., /img/macbook.jpg"
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="status">Status *</label>
                      <select
                        className="form-select"
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                      >
                        <option value="available">Available</option>
                        <option value="borrowed">Borrowed</option>
                        <option value="due-soon">Due Soon</option>
                        <option value="returned">Returned</option>
                      </select>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="condition">Condition Note</label>
                      <input
                        className="form-control"
                        type="text"
                        id="condition"
                        name="condition"
                        value={formData.condition}
                        onChange={handleChange}
                        placeholder="e.g., Battery included"
                      />
                    </div>
                  </div>
                </fieldset>

                <fieldset>
                  <legend>Borrowing Information (optional)</legend>
                  
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="borrower">Borrower Name</label>
                      <input
                        className="form-control"
                        type="text"
                        id="borrower"
                        name="borrower"
                        value={formData.borrower}
                        onChange={handleChange}
                        placeholder="Name of person borrowing"
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="borrowDate">Borrow Date</label>
                      <input
                        className="form-control"
                        type="date"
                        id="borrowDate"
                        name="borrowDate"
                        value={formData.borrowDate}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="dueDate">Due Date</label>
                      <input
                        className="form-control"
                        type="date"
                        id="dueDate"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </fieldset>

                <div className="d-grid gap-2 gap-sm-3 d-sm-flex">
                  <button
                    className="btn btn-return"
                    type="submit"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Adding Item...' : 'Add Item'}
                  </button>
                  <button
                    className="btn btn-outline-secondary"
                    type="reset"
                    onClick={handleReset}
                    disabled={isLoading}
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
