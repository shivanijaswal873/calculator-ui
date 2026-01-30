import Input from "../common/Input";
import Row from "../common/Row";

export default function MainComponent() {
  return (
    <div className="app">
      <h3 className="logo">
        SPLT <br /> TTER
      </h3>
      <div className="card">
        <div className="left">
          <Input label="Bill" icon="$"/>
          <label>Select Tip %</label>
          <div className="tip-grid">
            <button className="tip-btn">5%</button>
            <button className="tip-btn">10%</button>
            <button className="tip-btn">15%</button>
            <button className="tip-btn">25%</button>
            <button className="tip-btn">50%</button>
            <input type="number" className="custom" placeholder="Custom" />
          </div>
          <Input label="Number of People" icon="" />
        </div>
        <div className="right">
          <div>
            <Row title="Tip Amount" sub="/ person" amount="$0.00"/>
            <Row title="Totel" sub="/ person" amount="$0.00"/>
          </div>
          <button className="reset">RESET</button>
        </div>
      </div>
    </div>
  );
}
