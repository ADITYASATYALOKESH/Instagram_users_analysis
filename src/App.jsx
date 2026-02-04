import { useState } from "react";
import usersData from "./data/usersData";

import CountrySelector from "./components/CountrySelector";
import GenderPie from "./components/GenderPie";
import AgeBar from "./components/AgeBar";
import GrowthLine from "./components/GrowthLine";
import UsageBar from "./components/UsageBar";

function App() {
  const [country, setCountry] = useState(usersData[0]?.country);

  const data = usersData.find(c => c.country === country);

  if (!data) return <div>Loading...</div>;

  return (
    <div className="container">
      <header>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/960px-Instagram_logo_2016.svg.png" alt="Insta_logo" class="insta_logo" />
        <h1>Instagram Country Wise User Statistics</h1>
        <CountrySelector
          countries={usersData.map(c => c.country)}
          selected={country}
          onChange={setCountry}
        />
      </header>

      <div className="grid">
        <div className="card gender">
          <h3>Gender Distribution</h3>
          <GenderPie gender={data.gender} />
        </div>

        <div className="card age">
          <h3>Age Groups</h3>
          <AgeBar ageGroup={data.ageGroup} />
        </div>

        <div className="card usage">
          <h3>Usage Duration</h3>
          <UsageBar usage={data.user_categories_by_time} />
        </div>

        <div className="card growth">
          <h3>Year Wise Growth</h3>
          <GrowthLine growth={data.yearWiseGrowth} />
        </div>
      </div>

    </div>
  );
}
export default App;