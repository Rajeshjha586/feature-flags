import "./App.css";
import { Card, CardHeader, CardTitle } from "./components/Card/Card";
import { useFeatureFlags } from "./contexts/FeatureFlags";

function App() {
  const { features } = useFeatureFlags();
  console.log(features);

  return (
    <div className="container">
      <div className="grid">
        <Card>
          <CardHeader>
            <CardTitle>Product Management</CardTitle>
          </CardHeader>
        </Card>

        {features.isAdvancedAnalytics && (
          <Card>
            <CardHeader>
              <CardTitle>Advanced Analytics</CardTitle>
            </CardHeader>
          </Card>
        )}

        {features.isExperimentalFeature && (
          <Card>
            <CardHeader>
              <CardTitle>Experimental Feature</CardTitle>
            </CardHeader>
          </Card>
        )}

        {features.isMultipleAllowances && (
          <Card>
            <CardHeader>
              <CardTitle>Multiple Allowances</CardTitle>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
  );
}

export default App;
