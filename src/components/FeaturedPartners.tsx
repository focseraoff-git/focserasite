import { useEffect, useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { supabase } from "../integrations/supabase/client";

interface PartnerProfile {
  id: string;
  name: string | null;
  category: string;
  sub_category: string | null;
  avatar_url: string | null;
  rating: number | null;
  reviews_count: number | null;
  is_verified: boolean | null;
  experience_years: number | null;
  bio: string | null;
}

export default function FeaturedPartners() {
  const [partners, setPartners] = useState<PartnerProfile[]>([]);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const { data, error } = await supabase
          .from("partner_profiles")
          .select(
            "id, name, category, sub_category, avatar_url, rating, reviews_count, is_verified, experience_years, bio",
          )
          .eq("is_verified", true)
          .eq("is_available", true)
          .order("rating", { ascending: false })
          .limit(6);

        if (error) throw error;
        if (data && data.length > 0) {
          setPartners(data);
        }
      } catch (err) {
        console.error("Error fetching partners:", err);
      }
    };
    fetchPartners();
  }, []);

  const getInitials = (name: string | null) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const displayPartners = partners;

  return (
    <section id="partners" className="f-block-section f-partner-section">
      <div className="p-container">
        <header className="f-block-heading">
          <span className="p-eyebrow">The people behind the possibilities</span>
          <h2>Find your creative specialist</h2>
          <p>Meet the specialists who bring your ideas to life.</p>
        </header>
        {partners.length === 0 && <p>Explore photography, events, interiors and digital specialists in the <a href="/download">Focsera app</a>, or <a href="/contact">contact us</a> to discuss your requirements.</p>}
        <div className="f-block-grid">
          {displayPartners.map((partner) => (
            <article
              key={partner.id}
              className="f-quality-block f-partner-block"
            >
              <div className="f-block-copy">
                <span className="f-block-label">{partner.category}</span>
                <h3>{partner.sub_category || "Focsera Expert"}</h3>
                <p>{partner.bio}</p>
                <a
                  className="f-block-action"
                  href="https://play.google.com/store/apps/details?id=com.focsera.focsera"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find your expert <ArrowRight size={16} />
                </a>
              </div>
              <div className="f-block-photo">
                {partner.avatar_url ? (
                  <img
                    src={partner.avatar_url}
                    alt={partner.sub_category || "Focsera specialist"}
                    loading="lazy"
                  />
                ) : (
                  <span>{getInitials(partner.category)}</span>
                )}
                {partner.is_verified && (
                  <span className="f-photo-chip">
                    <CheckCircle2 size={15} /> Focsera verified
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
