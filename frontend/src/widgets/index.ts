import RichTextWidget from "./RichTextWidget.astro";
import ImageWidget from "./ImageWidget.astro";
import VideoWidget from "./VideoWidget.astro";
import LayoutWidget from "@apostrophecms/apostrophe-astro/widgets/LayoutWidget.astro";
import LayoutColumnWidget from "@apostrophecms/apostrophe-astro/widgets/LayoutColumnWidget.astro";
import FileWidget from "./FileWidget.astro";
import HeroWidget from "./HeroWidget.astro";
import ButtonWidget from "./ButtonWidget.astro";
import CardWidget from "./CardWidget.astro";
import KpiWidget from "./KpiWidget.astro";
import SkillWidget from "./SkillWidget.astro";
import ContainerWidget from "./ContainerWidget.astro";
import FlexWidget from "./FlexWidget.astro";
import ImageGalleryWidget from "./ImageGalleryWidget.astro";
import MerryGoRoundWidget from "./MerryGoRoundWidget.astro";
import CarouselWidget from "./CarouselWidget.astro";
import MapTimelineWidget from "./MapTimelineWidget.astro";
import TextWidget from "./TextWidget.astro";
import LabeledTextWidget from "./LabeledTextWidget.astro";
import SeparatorWidget from "./SeparatorWidget.astro";
import AccordionWidget from "./AccordionWidget.astro";
import IconWidget from "./IconWidget.astro";
import EmbedWidget from "./EmbedWidget.astro";
import AbsoluteWidget from "./AbsoluteWidget.astro";

const widgetComponents = {
  "@apostrophecms/rich-text": RichTextWidget,
  "@apostrophecms/image": ImageWidget,
  "@apostrophecms/video": VideoWidget,
  "@apostrophecms/layout": LayoutWidget,
  "@apostrophecms/layout-column": LayoutColumnWidget,
  "@apostrophecms/file": FileWidget,
  hero: HeroWidget,
  button: ButtonWidget,
  card: CardWidget,
  kpi: KpiWidget,
  skill: SkillWidget,
  container: ContainerWidget,
  flex: FlexWidget,
  "image-gallery": ImageGalleryWidget,
  "merry-go-round": MerryGoRoundWidget,
  carousel: CarouselWidget,
  "map-timeline": MapTimelineWidget,
  text: TextWidget,
  "labeled-text": LabeledTextWidget,
  separator: SeparatorWidget,
  accordion: AccordionWidget,
  icon: IconWidget,
  embed: EmbedWidget,
  absolute: AbsoluteWidget,
};

export default widgetComponents;
