export interface Industry {
  id: string;
  label: string;
  group: string;
}

export interface IndustryGroup {
  id: string;
  label: string;
  industries: Industry[];
}

export const INDUSTRY_GROUPS: IndustryGroup[] = [
  {
    id: "product_d2c",
    label: "Product D2C",
    industries: [
      { id: "beauty_personal_care", label: "Beauty & Personal Care", group: "product_d2c" },
      { id: "apparel_fashion", label: "Apparel & Fashion", group: "product_d2c" },
      { id: "jewelry_accessories", label: "Jewelry & Accessories", group: "product_d2c" },
      { id: "home_living", label: "Home & Living", group: "product_d2c" },
      { id: "electronics_gadgets", label: "Electronics & Gadgets", group: "product_d2c" },
      { id: "pet_care_supplies", label: "Pet Care & Supplies", group: "product_d2c" },
      { id: "baby_kids_products", label: "Baby & Kids Products", group: "product_d2c" },
      { id: "sports_fitness_gear", label: "Sports & Fitness Gear", group: "product_d2c" },
      { id: "ayurveda_herbal", label: "Ayurveda & Herbal Care", group: "product_d2c" },
      { id: "organic_eco_friendly", label: "Organic & Eco-Friendly Products", group: "product_d2c" },
    ]
  },
  {
    id: "food_beverage",
    label: "Food & Beverage",
    industries: [
      { id: "packaged_foods_snacks", label: "Packaged Foods & Snacks", group: "food_beverage" },
      { id: "beverages_drinks", label: "Beverages & Drinks", group: "food_beverage" },
      { id: "cloud_kitchen_tiffin", label: "Cloud Kitchen & Tiffin", group: "food_beverage" },
      { id: "bakery_confectionery", label: "Bakery & Confectionery", group: "food_beverage" },
      { id: "health_foods_supplements", label: "Health Foods & Supplements", group: "food_beverage" },
      { id: "specialty_gourmet_foods", label: "Specialty & Gourmet Foods", group: "food_beverage" },
    ]
  },
  {
    id: "health_wellness",
    label: "Health & Wellness",
    industries: [
      { id: "fitness_gym", label: "Fitness & Gym", group: "health_wellness" },
      { id: "yoga_meditation", label: "Yoga & Meditation", group: "health_wellness" },
      { id: "mental_health_coaching", label: "Mental Health & Coaching", group: "health_wellness" },
      { id: "nutrition_diet", label: "Nutrition & Diet", group: "health_wellness" },
      { id: "spa_salon", label: "Spa & Salon", group: "health_wellness" },
    ]
  },
  {
    id: "services_agencies",
    label: "Services & Agencies",
    industries: [
      { id: "digital_marketing_agency", label: "Digital Marketing Agency", group: "services_agencies" },
      { id: "design_creative_agency", label: "Design & Creative Agency", group: "services_agencies" },
      { id: "software_it_services", label: "Software & IT Services", group: "services_agencies" },
      { id: "ecommerce_services", label: "E-commerce Services", group: "services_agencies" },
      { id: "consulting_strategy", label: "Consulting & Strategy", group: "services_agencies" },
      { id: "event_management", label: "Event Management", group: "services_agencies" },
      { id: "photography_videography", label: "Photography & Videography", group: "services_agencies" },
    ]
  },
  {
    id: "creators_media",
    label: "Creators & Media",
    industries: [
      { id: "content_creator_influencer", label: "Content Creator / Influencer", group: "creators_media" },
      { id: "freelance_designer", label: "Freelance Designer", group: "creators_media" },
      { id: "blogger_writer", label: "Blogger / Writer", group: "creators_media" },
      { id: "podcaster_youtuber", label: "Podcaster / YouTuber", group: "creators_media" },
      { id: "online_educator_coach", label: "Online Educator / Coach", group: "creators_media" },
    ]
  },
  {
    id: "local_professional",
    label: "Local & Professional",
    industries: [
      { id: "real_estate", label: "Real Estate", group: "local_professional" },
      { id: "travel_hospitality", label: "Travel & Hospitality", group: "local_professional" },
      { id: "other", label: "Other", group: "local_professional" },
    ]
  }
];

export const ALL_INDUSTRIES: Industry[] = INDUSTRY_GROUPS.flatMap(group => group.industries);

export function getIndustryById(id: string): Industry | undefined {
  return ALL_INDUSTRIES.find(industry => industry.id === id);
}

export function getIndustryLabel(id: string): string {
  const industry = getIndustryById(id);
  return industry?.label ?? id;
}

export function searchIndustries(query: string): Industry[] {
  if (!query.trim()) return ALL_INDUSTRIES;
  const lowerQuery = query.toLowerCase();
  return ALL_INDUSTRIES.filter(industry => 
    industry.label.toLowerCase().includes(lowerQuery)
  );
}
