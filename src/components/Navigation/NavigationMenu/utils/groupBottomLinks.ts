import { BottomLinkProps } from "@/components/Navigation/NavigationMenu/NavigationMenu";

type BottomLinkGroup = { highlighted: boolean; links: BottomLinkProps[] };

/**
 * The bottom links in runs: highlighted links that follow each other share one card, the others stand alone.
 */
const groupBottomLinks = (links: BottomLinkProps[]) =>
  links.reduce<BottomLinkGroup[]>((groups, link) => {
    const highlighted = !!link.highlighted;
    const last = groups.at(-1);

    return last?.highlighted === highlighted
      ? [...groups.slice(0, -1), { highlighted, links: [...last.links, link] }]
      : [...groups, { highlighted, links: [link] }];
  }, []);

export default groupBottomLinks;
