import { Link } from 'react-router';

const NotFound = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h2>404 - Where are you?</h2>
    <p>This page doesn't exist.</p>
    <Link to="/">Go back to Home Town (Home)</Link>
  </div>
);

export default NotFound;
