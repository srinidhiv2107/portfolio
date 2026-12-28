// The divider that opens a section: a node on the trail, a rule across the page and a hanging tab.
const SectionHead = ({ children }) => (
  <div className="section-head">
    <span className="trail-node" data-node aria-hidden="true" />
    <span className="section-head__rule" aria-hidden="true" />
    <div className="section-head__tab">
      <h2 className="section-head__title h4">{children}</h2>
    </div>
  </div>
);

export default SectionHead;
