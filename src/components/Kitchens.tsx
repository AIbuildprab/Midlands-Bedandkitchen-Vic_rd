import Image from "next/image";
import { Catalog, CatalogBlock } from "./Catalog";
import { kitchenFilters, kitchenProducts } from "@/lib/catalog-data";

export function Kitchens() {
  return (
    <section id="kitchens" className="compact">
      <div className="split-section reverse">
        <div>
          <div className="eyebrow">Fitted kitchens</div>
          <h2>Bespoke kitchen design and fitting, from survey to final fix</h2>
          <p>
            We manufacture kitchen furniture to your exact space and install it
            with our own joiners. Integrated appliances, handleless gloss or
            matte fronts, and one detail most fitters don&apos;t offer — custom
            coloured glass splashbacks, made to match your kitchen exactly.
          </p>
          <div
            className="grid3 features"
            style={{ gridTemplateColumns: "1fr", marginTop: "20px" }}
          >
            <div className="feature">Handleless & shaker-style fronts</div>
            <div className="feature">Integrated ovens, hobs & extraction</div>
            <div
              className="feature"
              style={{ borderLeftColor: "var(--brand-accent)" }}
            >
              Custom glass splashback colours
            </div>
          </div>
        </div>
        <div className="split-photo bracketed">
          <Image
            src="/images/gmaps/kitchen-navy-cream-shaker-island.jpg"
            alt="Navy and cream shaker kitchen with marble worktops and island seating"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
          <span className="bl" />
          <span className="br" />
        </div>
      </div>

      <CatalogBlock
        id="kitchen-styles"
        breadcrumb={{ parent: "Kitchens", current: "Styles" }}
        title="Browse kitchen styles"
        intro="German, Italian and British supplier ranges — fitted by our team with integrated appliances and optional custom glass splashbacks."
      >
        <Catalog
          id="kitchens"
          ariaLabel="Filter kitchen styles"
          sidebarTitle="Categories"
          filters={kitchenFilters}
          countSuffix="styles"
          initialCount={9}
          sidebarNote="Prices on enquiry — every kitchen is bespoke"
          variant="products"
          products={kitchenProducts}
        />
      </CatalogBlock>
    </section>
  );
}
