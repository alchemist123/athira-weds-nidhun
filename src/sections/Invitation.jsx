import Lamp from '../art/Lamp.jsx';
import { CarvedCrown, Lotus } from '../art/Ornaments.jsx';
import { brideFamily, groomFamily, couple } from '../wedding.js';

export default function Invitation() {
  return (
    <section className="invitation grain" aria-labelledby="invite-title">
      <div className="carved">
        <CarvedCrown />
        <div className="carved-body">
          <Lamp className="invite-lamp" />
          <p className="ml mantra" lang="ml">ഓം ഗം ഗണപതയേ നമഃ</p>
          <p className="parents">{brideFamily.parents}</p>
          <p className="address">{brideFamily.address}</p>
          <h2 id="invite-title" className="lead">
            warmly invite you to the wedding ceremony of our beloved daughter
          </h2>
          <p className="script-name">{couple.bride}</p>
          <p className="grand">{brideFamily.grandparents}</p>
          <p className="amp">with</p>
          <p className="script-name">{couple.groom}</p>
          <p className="parents">Son of {groomFamily.parents}</p>
          <p className="address">{groomFamily.address}</p>
          <p className="grand">{groomFamily.grandparents}</p>
        </div>
        <div className="carved-base">
          <Lotus />
          <Lotus />
          <Lotus />
        </div>
      </div>
    </section>
  );
}
