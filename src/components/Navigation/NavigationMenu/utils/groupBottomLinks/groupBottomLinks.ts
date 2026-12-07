import type { BottomLinkProps } from "@/components/Navigation/NavigationMenu/NavigationMenu";

export interface BottomLinkGroup {
  /**
   * Whether the links of the group are highlighted: they then stand on one card
   */
  isHighlighted: boolean;
  links: BottomLinkProps[];
}

/**
 * The bottom links in runs, in their order: the highlighted links that follow each other make one group, and so do the
 * plain ones between them.
 */
export const groupBottomLinks = (links: BottomLinkProps[]): BottomLinkGroup[] =>
  links.reduce<BottomLinkGroup[]>((groups, link) => {
    const isHighlighted = !!link.highlighted;
    const last = groups.at(-1);

    return last?.isHighlighted === isHighlighted
      ? [...groups.slice(0, -1), { isHighlighted, links: [...last.links, link] }]
      : [...groups, { isHighlighted, links: [link] }];
  }, []);
