import HomeTab from "./HomeTab";
import ProductsTab from "./ProductsTab";
import QualityTab from "./QualityTab";
import AboutTab from "./AboutTab";
import StoryTab from "./StoryTab";
import DifferenceTab from "./DifferenceTab";
import PhilosophyTab from "./PhilosophyTab";
import WhySilotiTab from "./WhySilotiTab";
import ExploreRangeTab from "./ExploreRangeTab";
import ContactTab from "./ContactTab";
import HappyCustomersTab from "./HappyCustomersTab";

type Props = { onOpenProduct: (id: string) => void };

export default function HomePage({ onOpenProduct }: Props) {
  return <main><HomeTab /><ProductsTab onOpenProduct={onOpenProduct} /><QualityTab /><AboutTab /><StoryTab /><DifferenceTab /><PhilosophyTab /><WhySilotiTab /><ExploreRangeTab /><ContactTab /><HappyCustomersTab /></main>;
}
