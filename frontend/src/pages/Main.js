import React, { useEffect } from 'react';
import {
  BrowserRouter as Route, Switch,
} from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { setRulesAsync } from '../actions/rulesAction';
import '../styles/Main.css';
import ResourcesContainer from '../components/ResourcesContainer/ResourcesContainer';
import KingdomBuildings from '../components/kingdomBuildings/KingdomBuildings';
import BuildingDetails from '../components/BuildingDetails/BuildingDetails';

function Main({ rules, getRules }) {
  useEffect(() => {
    getRules();
  }, []);

  return (
    <div className="main-container">
      <div className="menu-container" />
      <ResourcesContainer className="resources-container" />

      <div className="content-container">
        <Switch>
          <Route path="/kingdom/buildings" component={KingdomBuildings} />
          <Route path="/kingdom/buildings/:id" component={BuildingDetails} />
          <Route path="/kingdom/troops">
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

Main.propTypes = {
  rules: PropTypes.instanceOf(PropTypes.object).isRequired,
  getRules: PropTypes.func.isRequired,
};

const mapStateToProps = ({ rules }) => ({
  rules: rules.rules,
});

const mapDispatchToProps = (dispatch) => ({
  getRules: () => dispatch(setRulesAsync()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Main);
