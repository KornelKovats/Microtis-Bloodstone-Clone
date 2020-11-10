import React from 'react';
import PropTypes from 'prop-types';
import './LeaderboardBuildings.css';

function LeaderboardBuildings(/* { leaderboardBuildings } */) {
  let shownLimit = 10;

  const onClickHandler = () => {
    shownLimit += 10;
  };

  const leaderboardBuildings = [
    {
      kingdomname: 'alma',
      buildingsLevel: 100,
    }, {
      kingdomname: 'cica',
      buildingsLevel: 99,
    },
  ];

  return (
    <div className="leaderboard-building">
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Kingdom</th>
            <th>Total Levels of Buildings</th>
          </tr>
        </thead>
        <tbody>
          {
        leaderboardBuildings.map((track, index) => {
          if (index < shownLimit) {
            return (
              <tr>
                <td>{index + 1}</td>
                <td>{track.kingdomname}</td>
                <td>{track.buildingsLevel}</td>
              </tr>
            );
          }
          return null;
        })
      }
        </tbody>
      </table>
      <button type="button" onClick={onClickHandler} className="show-more">Show More</button>
    </div>
  );
}

// LeaderboardBuildings.propTypes = {
//   leaderboardBuildings: PropTypes.arrayOf(PropTypes.object).isRequired,
// };

export default LeaderboardBuildings;
