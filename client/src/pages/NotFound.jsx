import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
export default function NotFound() {
  return (
    <div className="text-center py-32">
      <div className="font-display text-7xl font-bold gradient-text">404</div>
      <p className="mt-4 text-slate-500">This page wandered off.</p>
      <Link to="/"><Button className="mt-6">Go home</Button></Link>
    </div>
  );
}
