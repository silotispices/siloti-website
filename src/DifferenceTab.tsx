export default function DifferenceTab() {
  const items = [["01", "Carefully Selected", "Raw Materials"], ["02", "Hygienic", "Processing"], ["03", "Quality Tested", "Products"], ["04", "Responsible", "Packaging"]];
  return <section className="section difference" id="different"><div className="section-head"><p className="overline">THE SILOTI DIFFERENCE</p><h2>What Makes Siloti Different</h2></div><div className="difference-grid">{items.map(([number, first, second]) => <div className="difference-item" key={number}>{first}<br />{second}</div>)}</div><div className="claims"><span>No Artificial Colours</span><span>No Preservatives</span><span>No Unnecessary Additives</span></div></section>;
}
