import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Route, Router } from 'wouter';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Ideation from './pages/Ideation';
import Strategy from './pages/Strategy';
import Library from './pages/Library';
import Analytics from './pages/Analytics';
import Collaboration from './pages/Collaboration';

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <Router>
        <div className="min-h-screen bg-cream">
          <Navigation />
          <main className="transition-all duration-300 ease-in-out">
            <Route path="/" component={Dashboard} />
            <Route path="/calendar" component={Calendar} />
            <Route path="/ideation" component={Ideation} />
            <Route path="/strategy" component={Strategy} />
            <Route path="/library" component={Library} />
            <Route path="/analytics" component={Analytics} />
            <Route path="/collaboration" component={Collaboration} />
          </main>
        </div>
      </Router>
    </DndProvider>
  );
}

export default App;