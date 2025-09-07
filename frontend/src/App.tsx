import { Button } from "./components/ui/Button";
import { PlusIcon } from "./icons/PlusIcon";
import  { ShareIcon } from "./icons/ShareIcon";
import { Card } from "./components/Card";
function App() {
  return (
    <div className=" ">
      <Card title="My First Brain" />

      <div className="flex flex-col items-center">
        <br />
        <Button
          variant="primary"
          size="md"
          text="Add Content"
          startIcon={<PlusIcon size="md" />}
          onClick={() => {}}
        />
          <br />
        <Button variant="secondary" size="md" text="Share Brain" startIcon={<ShareIcon size="md" />} className="flex items-center" onClick={() => {}} />
      </div>
      
    </div>
  );
}

export default App;
