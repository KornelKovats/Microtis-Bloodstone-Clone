import React from 'react';
import {
  BrowserRouter as Route, Switch, useRouteMatch, useParams,
} from 'react-router-dom';
import '../styles/Main.css';
import ResourcesContainer from '../components/ResourcesContainer/ResourcesContainer';
import KingdomBuildings from '../components/kingdomBuildings/KingdomBuildings';

function MainPage() {
  const { path, url } = useRouteMatch();
  const { buildingId } = useParams();

  return (
    <div className="main-container">
      <div className="menu-container" />
      <ResourcesContainer className="resources-container" />

      <div className="content-container">
        <Switch>
          <Route path={`${path}/buildings`}>
            <KingdomBuildings />
          </Route>
          <Route path={`${path}/buildings/:buildingId`}>
            <h1>
              Building info of
              {buildingId}
            </h1>
          </Route>
          <Route path={`${path}/troops`}>
            <h1>
              Troops
            </h1>
          </Route>
        </Switch>
      </div>

      <div className="construction-log-container" />

    </div>
  );
}

export default MainPage;
