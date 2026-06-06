import { NavLink } from 'react-router';

export default function Header() {
  return (
    <>
      <header className="site-header py-4">
        <div className="container">
          <p className="site-label mb-2">INFO 340 Project</p>
          <h1 className="display-6 mb-2">Equipment Borrowing Log</h1>
          <p className="header-tagline mb-0">A shared record of borrowed, returned, and due-soon equipment.</p>
        </div>
      </header>

      <nav className="site-nav border-bottom" aria-label="Main navigation">
        <div className="container py-3">
          <ul className="nav nav-pills row row-cols-2 row-cols-md-auto g-2 mb-0">
            <li className="nav-item col"><NavLink className="nav-link" to="/log">Log View</NavLink></li>
            <li className="nav-item col"><NavLink className="nav-link" to="/borrow">Add Entry</NavLink></li>            
            <li className="nav-item col"><NavLink className="nav-link" to="/add">Add Item</NavLink></li>
            <li className="nav-item col"><NavLink className="nav-link" to="/about">About</NavLink></li>
          </ul>
        </div>
      </nav>
    </>
  );
}
