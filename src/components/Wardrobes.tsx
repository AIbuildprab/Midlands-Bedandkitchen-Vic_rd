import Image from "next/image";
import { Catalog, CatalogBlock } from "./Catalog";
import {
  wardrobeFilters,
  wardrobeProducts,
} from "@/lib/catalog-data";

export function Wardrobes() {
  return (
    <section id="wardrobes" className="compact">
      <div className="split-section">
        <div>
          <div className="eyebrow">Fitted bedrooms</div>
          <h2>Fitted wardrobes and bedrooms, built around your room</h2>
          <p>
            Every fitted bedroom starts with a proper site survey, not a
            catalogue size. Sliding mirror doors to open up a small room,
            shaker-style doors for a classic look, or a full walk-in system with
            shelving, drawers, and hanging space laid out exactly how you need
            it — all made to measure and installed by our own joiners.
          </p>
          <div
            className="grid3 features"
            style={{ gridTemplateColumns: "1fr", marginTop: "20px" }}
          >
            <div className="feature">Sliding, mirrored & hinged doors</div>
            <div className="feature">
              Built-in LED lighting, standard on walk-ins
            </div>
            <div className="feature">
              Oak, grey woodgrain & painted shaker finishes
            </div>
          </div>
        </div>
        <div className="split-photo bracketed">
          <Image
            src="/images/gmaps/bedroom-grey-shaker-fitted.jpg"
            alt="Grey shaker fitted bedroom with wardrobes, overbed storage and dressing table"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
          <span className="bl" />
          <span className="br" />
        </div>
      </div>

      <CatalogBlock
        id="wardrobe-styles"
        breadcrumb={{ parent: "Wardrobes", current: "Styles" }}
        title="Browse wardrobe styles"
        intro="Every style is made to measure by our West Midlands team — pick a starting point, then we tailor layout, finishes and internals to your room."
      >
        <Catalog
          id="wardrobes"
          ariaLabel="Filter wardrobe styles"
          sidebarTitle="Categories"
          filters={wardrobeFilters}
          countSuffix="styles"
          initialCount={13}
          sidebarNote="Prices on enquiry — every job is bespoke"
          variant="products"
          products={wardrobeProducts}
        />
      </CatalogBlock>
    </section>
  );
}
