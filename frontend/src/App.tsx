import InitialSync from './InitialSync';
import './App.css';

export default function App() {
  return <main>
    <h1>Cropster sync</h1>
    <p>New changes are sent automatically once Enable Integration is on. Keep this page open until each sync completes.</p>
    <InitialSync />
  </main>;
}
