import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { supabase } from "../integrations/supabase/client";
import { Link } from "react-router-dom";
import { getOptimizedSlug } from "../lib/seoHelper";

interface UnifiedPackage {
  id: string;
  domain: string;
  name: string;
  description: string | null;
  price: number | null;
  thumbnail: string | null;
  is_active: boolean | null;
  metadata: any;
}

export default function FeaturedPackages() {
  const [packages, setPackages] = useState<UnifiedPackage[]>([]);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const { data, error } = await supabase
          .from("unified_packages")
          .select("*")
          .eq("is_active", true)
          .order("price", { ascending: true })
          .limit(6);

        if (error) throw error;
        if (data && data.length > 0) {
          setPackages(data);
        }
      } catch (err) {
        console.error("Error fetching packages:", err);
      }
    };
    fetchPackages();
  }, []);

  const displayPackages = packages;

  return (
    <section id="packages" className="f-block-section">
      <div className="p-container">
        <header className="f-block-heading">
          <span className="p-eyebrow">Made for your next big thing</span>
          <h2>Featured Packages</h2>
          <p>Thoughtfully planned. Beautifully delivered.</p>
        </header>
        {packages.length === 0 && <p><Link to="/contact">Tell us about your project</Link> to discuss a package and quotation.</p>}
        <div className="f-block-grid">
          {displayPackages.map((pkg) => (
            <article key={pkg.id} className="f-quality-block f-package-block">
              <div className="f-block-copy">
                <span className="f-block-label">
                  {pkg.metadata?.tag || pkg.domain}
                </span>
                <h3>{pkg.name}</h3>
                <p>{pkg.description}</p>
                <Link
                  to={`/${getOptimizedSlug(pkg.name, "package", pkg.id)}`}
                  className="f-block-action"
                >
                  Explore package <ArrowRight size={16} />
                </Link>
              </div>
              <div className="f-block-photo">
                <img
                  src={pkg.thumbnail || "/images/campaign/focsera-events.webp"}
                  alt={pkg.name}
                  loading="lazy"
                />
                <span className="f-photo-chip">Tailored to your project</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
