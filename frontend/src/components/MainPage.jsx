import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import { useUser } from '../context/userContext.jsx';

// mise en page commune à toutes les pages une fois connecté : le header + la page courante
function MainPage() {
  const { user } = useUser();

  return (
    <div>
        <Header />

        <div className="section">
            <div className="contentZone">
                {/* dans contentZone : sinon le header (position fixed) le recouvre */}
                {user.isDemo &&
                <p className="demoBanner">
                    You are using the demo account: you can browse both forums, post, comment and like.
                    Managing accounts (validation, roles, deletion) and editing the profile are disabled.
                </p>}
                <Outlet />
            </div>
        </div>
    </div>
  );
}

export default MainPage;
