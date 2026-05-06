import "./App.css";
import Child from "./Child";

function Parent() {
  return (
    <div className="container">
      <div className="parent-box">
        <h2>Parent Component</h2>
        <Child name="Ditya" age={19} />
      </div>
    </div>
  );
}

export default Parent;